package com.campus.user.controller;

import com.campus.user.model.User;
import com.campus.user.repository.UserRepository;
import com.campus.user.security.JwtUtil;
import com.campus.user.service.NotificationService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Optional;

/**
 * Controller REST pour la gestion des utilisateurs
 */
@RestController
@RequestMapping("/api/users")
public class UserController {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private NotificationService notificationService;

    @Autowired
    private JwtUtil jwtUtil;

    @Autowired
    private PasswordEncoder passwordEncoder;

    /**
     * F9 : Inscription d'un utilisateur
     * POST /api/users/register
     */
    @PostMapping("/register")
    public ResponseEntity<?> registerUser(@Valid @RequestBody User user) {
        // Vérifier si l'email existe déjà
        if (userRepository.existsByEmail(user.getEmail())) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                    .body("Un utilisateur avec cet email existe déjà");
        }

        // Par défaut, rôle USER (étudiant)
        if (user.getRole() == null) {
            user.setRole(User.Role.USER);
        }

        // Encoder le mot de passe
        user.setPassword(passwordEncoder.encode(user.getPassword()));

        User savedUser = userRepository.save(user);

        // F12 : Envoyer une notification de bienvenue
        notificationService.sendEmailNotification(
                savedUser.getEmail(),
                "Bienvenue sur Campus Connecté",
                "Bonjour " + savedUser.getFirstName() + ", votre compte a été créé avec succès !"
        );

        return ResponseEntity.status(HttpStatus.CREATED).body(savedUser);
    }

    /**
     * F9 : Connexion d'un utilisateur (simplifié - sans JWT pour l'instant)
     * POST /api/users/login
     */
    @PostMapping("/login")
    public ResponseEntity<?> loginUser(@RequestBody Map<String, String> credentials) {
        String email = credentials.get("email");
        String password = credentials.get("password");

        Optional<User> userOpt = userRepository.findByEmail(email);

        if (userOpt.isEmpty()) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED)
                    .body("Email ou mot de passe incorrect");
        }

        User user = userOpt.get();

        // Vérification du mot de passe avec BCrypt
        if (!passwordEncoder.matches(password, user.getPassword())) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED)
                    .body("Email ou mot de passe incorrect");
        }

        if (!user.getIsActive()) {
            return ResponseEntity.status(HttpStatus.FORBIDDEN)
                    .body("Compte désactivé");
        }

        // Générer le token JWT
        String token = jwtUtil.generateToken(user.getEmail(), user.getRole().name());

        // Retourner les informations de l'utilisateur avec le token
        Map<String, Object> response = new HashMap<>();
        response.put("id", user.getId());
        response.put("email", user.getEmail());
        response.put("firstName", user.getFirstName());
        response.put("lastName", user.getLastName());
        response.put("role", user.getRole());
        response.put("token", token);
        response.put("tokenType", "Bearer");

        return ResponseEntity.ok(response);
    }

    /**
     * F10 : Modifier le rôle d'un utilisateur
     * PUT /api/users/{id}/role
     * Nécessite le rôle ADMIN
     */
    @PutMapping("/{id}/role")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<?> updateUserRole(@PathVariable Long id, @RequestBody Map<String, String> roleData) {
        Optional<User> userOpt = userRepository.findById(id);

        if (userOpt.isEmpty()) {
            return ResponseEntity.notFound().build();
        }

        User user = userOpt.get();
        String newRole = roleData.get("role");

        try {
            user.setRole(User.Role.valueOf(newRole.toUpperCase()));
            User updatedUser = userRepository.save(user);

            // F12 : Notifier l'utilisateur du changement de rôle
            notificationService.sendEmailNotification(
                    updatedUser.getEmail(),
                    "Changement de rôle",
                    "Votre rôle a été modifié en : " + updatedUser.getRole()
            );

            return ResponseEntity.ok(updatedUser);
        } catch (IllegalArgumentException e) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                    .body("Rôle invalide. Rôles disponibles : USER, ADMIN, CLUB");
        }
    }

    /**
     * F11 : Modifier les informations d'un utilisateur
     * PUT /api/users/{id}
     */
    @PutMapping("/{id}")
    public ResponseEntity<?> updateUser(@PathVariable Long id, @Valid @RequestBody User userDetails) {
        Optional<User> userOpt = userRepository.findById(id);

        if (userOpt.isEmpty()) {
            return ResponseEntity.notFound().build();
        }

        User user = userOpt.get();

        // Mettre à jour les champs modifiables
        if (userDetails.getFirstName() != null) {
            user.setFirstName(userDetails.getFirstName());
        }
        if (userDetails.getLastName() != null) {
            user.setLastName(userDetails.getLastName());
        }
        if (userDetails.getPhone() != null) {
            user.setPhone(userDetails.getPhone());
        }
        if (userDetails.getPassword() != null) {
            user.setPassword(passwordEncoder.encode(userDetails.getPassword()));
        }

        User updatedUser = userRepository.save(user);

        // F12 : Notifier l'utilisateur de la modification
        notificationService.sendEmailNotification(
                updatedUser.getEmail(),
                "Modification de votre compte",
                "Vos informations ont été mises à jour avec succès."
        );

        return ResponseEntity.ok(updatedUser);
    }

    /**
     * Récupérer un utilisateur par ID
     * GET /api/users/{id}
     */
    @GetMapping("/{id}")
    public ResponseEntity<User> getUserById(@PathVariable Long id) {
        Optional<User> user = userRepository.findById(id);
        return user.map(ResponseEntity::ok)
                   .orElse(ResponseEntity.notFound().build());
    }

    /**
     * Lister tous les utilisateurs
     * GET /api/users
     */
    @GetMapping
    public ResponseEntity<List<User>> getAllUsers() {
        List<User> users = userRepository.findAll();
        return ResponseEntity.ok(users);
    }

    /**
     * F10 : Lister les utilisateurs par rôle
     * GET /api/users/by-role/{role}
     */
    @GetMapping("/by-role/{role}")
    public ResponseEntity<?> getUsersByRole(@PathVariable String role) {
        try {
            User.Role userRole = User.Role.valueOf(role.toUpperCase());
            List<User> users = userRepository.findByRole(userRole);
            return ResponseEntity.ok(users);
        } catch (IllegalArgumentException e) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                    .body("Rôle invalide. Rôles disponibles : USER, ADMIN, CLUB");
        }
    }

    /**
     * F12 : Envoyer une notification à un utilisateur
     * POST /api/users/{id}/notify
     */
    @PostMapping("/{id}/notify")
    public ResponseEntity<?> sendNotificationToUser(
            @PathVariable Long id,
            @RequestBody Map<String, String> notification) {
        Optional<User> userOpt = userRepository.findById(id);

        if (userOpt.isEmpty()) {
            return ResponseEntity.notFound().build();
        }

        User user = userOpt.get();
        String message = notification.get("message");
        String type = notification.getOrDefault("type", "email");

        if ("email".equals(type)) {
            notificationService.sendEmailNotification(
                    user.getEmail(),
                    notification.getOrDefault("subject", "Notification Campus Connecté"),
                    message
            );
        } else if ("push".equals(type)) {
            notificationService.sendPushNotification(user.getId(), message);
        }

        return ResponseEntity.ok("Notification envoyée à l'utilisateur " + user.getEmail());
    }
}

