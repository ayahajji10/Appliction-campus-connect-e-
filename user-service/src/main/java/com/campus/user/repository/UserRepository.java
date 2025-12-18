package com.campus.user.repository;

import com.campus.user.model.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

/**
 * Repository pour les utilisateurs
 */
@Repository
public interface UserRepository extends JpaRepository<User, Long> {

    /**
     * Trouver un utilisateur par email
     */
    Optional<User> findByEmail(String email);

    /**
     * Vérifier si un email existe
     */
    boolean existsByEmail(String email);

    /**
     * Trouver les utilisateurs par rôle
     */
    java.util.List<User> findByRole(User.Role role);
}






