package com.campus.club.controller;

import com.campus.club.model.Club;
import com.campus.club.repository.ClubRepository;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

/**
 * Controller REST pour la gestion des clubs
 * Complément à Spring Data REST pour les opérations personnalisées
 */
@RestController
public class ClubController {

    @Autowired
    private ClubRepository clubRepository;

    /**
     * F3 : Inscrire un utilisateur à un club
     * POST /api/clubs/{clubId}/members/{userId}
     */
    @PostMapping("/{clubId}/members/{userId}")
    public ResponseEntity<?> addMemberToClub(@PathVariable Long clubId, @PathVariable Long userId) {
        Optional<Club> clubOpt = clubRepository.findById(clubId);

        if (clubOpt.isEmpty()) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND)
                    .body("Club non trouvé avec l'ID : " + clubId);
        }

        Club club = clubOpt.get();

        if (club.getMembers().contains(userId)) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                    .body("L'utilisateur est déjà membre de ce club");
        }

        club.addMember(userId);
        clubRepository.save(club);

        return ResponseEntity.ok()
                .body("Utilisateur " + userId + " inscrit au club " + club.getName());
    }

    /**
     * Retirer un utilisateur d'un club
     * DELETE /api/clubs/{clubId}/members/{userId}
     */
    @DeleteMapping("/{clubId}/members/{userId}")
    public ResponseEntity<?> removeMemberFromClub(@PathVariable Long clubId, @PathVariable Long userId) {
        Optional<Club> clubOpt = clubRepository.findById(clubId);

        if (clubOpt.isEmpty()) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND)
                    .body("Club non trouvé avec l'ID : " + clubId);
        }

        Club club = clubOpt.get();
        club.removeMember(userId);
        clubRepository.save(club);

        return ResponseEntity.ok()
                .body("Utilisateur " + userId + " retiré du club " + club.getName());
    }

    /**
     * F4 : Voir les activités d'un club
     * GET /api/clubs/{clubId}/activities
     */
    @GetMapping("/{clubId}/activities")
    public ResponseEntity<?> getClubActivities(@PathVariable Long clubId) {
        Optional<Club> clubOpt = clubRepository.findById(clubId);

        if (clubOpt.isEmpty()) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND)
                    .body("Club non trouvé avec l'ID : " + clubId);
        }

        Club club = clubOpt.get();
        return ResponseEntity.ok(club.getActivities());
    }

    /**
     * Ajouter une activité à un club
     * POST /api/clubs/{clubId}/activities
     */
    @PostMapping("/{clubId}/activities")
    public ResponseEntity<?> addActivityToClub(@PathVariable Long clubId, @RequestBody String activity) {
        Optional<Club> clubOpt = clubRepository.findById(clubId);

        if (clubOpt.isEmpty()) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND)
                    .body("Club non trouvé avec l'ID : " + clubId);
        }

        Club club = clubOpt.get();
        club.addActivity(activity);
        clubRepository.save(club);

        return ResponseEntity.ok()
                .body("Activité ajoutée au club " + club.getName());
    }

    /**
     * Lister les membres d'un club
     * GET /api/clubs/{clubId}/members
     */
    @GetMapping("/{clubId}/members")
    public ResponseEntity<?> getClubMembers(@PathVariable Long clubId) {
        Optional<Club> clubOpt = clubRepository.findById(clubId);

        if (clubOpt.isEmpty()) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND)
                    .body("Club non trouvé avec l'ID : " + clubId);
        }

        Club club = clubOpt.get();
        return ResponseEntity.ok(club.getMembers());
    }
}
