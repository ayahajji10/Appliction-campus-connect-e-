package com.campus.event.repository;

import com.campus.event.model.Event;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.time.LocalDateTime;
import java.util.List;

/**
 * Repository pour les événements
 */
@Repository
public interface EventRepository extends JpaRepository<Event, Long> {

    /**
     * F6 : Lister les événements par date
     * Trouve les événements après une date donnée
     */
    List<Event> findByEventDateAfter(LocalDateTime date);

    /**
     * F6 : Lister les événements par club
     * Trouve tous les événements d'un club
     */
    List<Event> findByClubId(Long clubId);

    /**
     * Trouve les événements entre deux dates
     */
    List<Event> findByEventDateBetween(LocalDateTime startDate, LocalDateTime endDate);

    /**
     * Trouve les événements par organisateur
     */
    List<Event> findByOrganizer(String organizer);
}






