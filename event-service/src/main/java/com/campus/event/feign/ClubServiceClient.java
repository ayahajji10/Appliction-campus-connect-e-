package com.campus.event.feign;

import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;

import java.util.Map;

/**
 * F8 : FeignClient pour consommer les données des clubs
 * Appelle le club-service via Eureka
 */
@FeignClient(name = "club-service", path = "/api/clubs")
public interface ClubServiceClient {

    /**
     * Récupère les informations d'un club par son ID
     * GET /api/clubs/{clubId}
     */
    @GetMapping("/{clubId}")
    Map<String, Object> getClubById(@PathVariable("clubId") Long clubId);

    /**
     * Récupère tous les clubs
     * GET /api/clubs
     */
    @GetMapping
    Map<String, Object> getAllClubs();
}






