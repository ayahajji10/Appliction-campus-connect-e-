package com.campus.event.controller;

import com.campus.event.feign.ClubServiceClient;
import com.campus.event.model.Event;
import com.campus.event.repository.EventRepository;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Optional;

/**
 * Controller REST pour la gestion des événements
 */
@RestController
@RequestMapping("/api/events")
public class EventController {

    @Autowired
    private EventRepository eventRepository;

    @Autowired
    private ClubServiceClient clubServiceClient;

    /**
     * F5 : Créer un événement
     * POST /api/events
     */
    @PostMapping
    public ResponseEntity<Event> createEvent(@Valid @RequestBody Event event) {
        // F7 : Vérifier que le club existe si clubId est fourni
        if (event.getClubId() != null) {
            try {
                clubServiceClient.getClubById(event.getClubId());
            } catch (Exception e) {
                return ResponseEntity.status(HttpStatus.BAD_REQUEST).build();
            }
        }

        Event savedEvent = eventRepository.save(event);
        return ResponseEntity.status(HttpStatus.CREATED).body(savedEvent);
    }

    /**
     * F5 : Modifier un événement
     * PUT /api/events/{id}
     */
    @PutMapping("/{id}")
    public ResponseEntity<Event> updateEvent(@PathVariable Long id, @Valid @RequestBody Event eventDetails) {
        Optional<Event> eventOpt = eventRepository.findById(id);

        if (eventOpt.isEmpty()) {
            return ResponseEntity.notFound().build();
        }

        Event event = eventOpt.get();
        event.setTitle(eventDetails.getTitle());
        event.setDescription(eventDetails.getDescription());
        event.setEventDate(eventDetails.getEventDate());
        event.setLocation(eventDetails.getLocation());
        event.setClubId(eventDetails.getClubId());
        event.setOrganizer(eventDetails.getOrganizer());
        event.setMaxParticipants(eventDetails.getMaxParticipants());

        Event updatedEvent = eventRepository.save(event);
        return ResponseEntity.ok(updatedEvent);
    }

    /**
     * F5 : Supprimer un événement
     * DELETE /api/events/{id}
     */
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteEvent(@PathVariable Long id) {
        if (!eventRepository.existsById(id)) {
            return ResponseEntity.notFound().build();
        }
        eventRepository.deleteById(id);
        return ResponseEntity.noContent().build();
    }

    /**
     * Récupérer un événement par ID
     * GET /api/events/{id}
     */
    @GetMapping("/{id}")
    public ResponseEntity<Event> getEventById(@PathVariable Long id) {
        Optional<Event> event = eventRepository.findById(id);
        return event.map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    /**
     * F6 : Lister tous les événements
     * GET /api/events
     */
    @GetMapping
    public ResponseEntity<List<Event>> getAllEvents() {
        List<Event> events = eventRepository.findAll();
        return ResponseEntity.ok(events);
    }

    /**
     * F6 : Lister les événements par date
     * GET /api/events/by-date?date=2024-01-01T00:00:00
     */
    @GetMapping("/by-date")
    public ResponseEntity<List<Event>> getEventsByDate(
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE_TIME) LocalDateTime date) {
        List<Event> events = eventRepository.findByEventDateAfter(date);
        return ResponseEntity.ok(events);
    }

    /**
     * F6 : Lister les événements par club
     * GET /api/events/by-club/{clubId}
     */
    @GetMapping("/by-club/{clubId}")
    public ResponseEntity<?> getEventsByClub(@PathVariable Long clubId) {
        // F8 : Vérifier que le club existe via FeignClient
        try {
            clubServiceClient.getClubById(clubId);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND)
                    .body("Club non trouvé avec l'ID : " + clubId);
        }

        List<Event> events = eventRepository.findByClubId(clubId);
        return ResponseEntity.ok(events);
    }

    /**
     * F7 : Associer un événement à un club
     * PUT /api/events/{eventId}/club/{clubId}
     */
    @PutMapping("/{eventId}/club/{clubId}")
    public ResponseEntity<?> associateEventToClub(@PathVariable Long eventId, @PathVariable Long clubId) {
        Optional<Event> eventOpt = eventRepository.findById(eventId);

        if (eventOpt.isEmpty()) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND)
                    .body("Événement non trouvé avec l'ID : " + eventId);
        }

        // F8 : Vérifier que le club existe via FeignClient
        try {
            clubServiceClient.getClubById(clubId);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND)
                    .body("Club non trouvé avec l'ID : " + clubId);
        }

        Event event = eventOpt.get();
        event.setClubId(clubId);
        Event updatedEvent = eventRepository.save(event);

        return ResponseEntity.ok(updatedEvent);
    }

    /**
     * Récupérer un événement avec les informations du club (F8)
     * GET /api/events/{id}/with-club
     */
    @GetMapping("/{id}/with-club")
    public ResponseEntity<?> getEventWithClub(@PathVariable Long id) {
        Optional<Event> eventOpt = eventRepository.findById(id);

        if (eventOpt.isEmpty()) {
            return ResponseEntity.notFound().build();
        }

        Event event = eventOpt.get();
        Map<String, Object> response = new HashMap<>();
        response.put("event", event);

        // F8 : Récupérer les informations du club via FeignClient
        if (event.getClubId() != null) {
            try {
                Map<String, Object> club = clubServiceClient.getClubById(event.getClubId());
                response.put("club", club);
            } catch (Exception e) {
                response.put("club", "Club non disponible");
            }
        }

        return ResponseEntity.ok(response);
    }

    /**
     * Inscrire un utilisateur à un événement
     * POST /api/events/{eventId}/register/{userId}
     */
    @PostMapping("/{eventId}/register/{userId}")
    public ResponseEntity<?> registerUserToEvent(@PathVariable Long eventId, @PathVariable Long userId) {
        Optional<Event> eventOpt = eventRepository.findById(eventId);

        if (eventOpt.isEmpty()) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND)
                    .body("Événement non trouvé avec l'ID : " + eventId);
        }

        Event event = eventOpt.get();
        if (event.getMaxParticipants() != null && event.getParticipants().size() >= event.getMaxParticipants()) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                    .body("L'événement est complet");
        }

        if (event.getParticipants().contains(userId)) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                    .body("Utilisateur déjà inscrit");
        }

        event.addParticipant(userId);
        eventRepository.save(event);

        return ResponseEntity.ok("Utilisateur inscrit avec succès !");
    }
}
