package com.campus.club.repository;

import com.campus.club.model.Club;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.rest.core.annotation.RepositoryRestResource;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

/**
 * Repository REST pour les clubs
 * Spring Data REST expose automatiquement les endpoints REST
 */
@Repository
@RepositoryRestResource(path = "clubs", collectionResourceRel = "clubs", itemResourceRel = "club")
public interface ClubRepository extends JpaRepository<Club, Long> {

    /**
     * F2 : Lister tous les clubs
     * GET /clubs
     */
    
    /**
     * Trouver un club par nom
     */
    Optional<Club> findByName(String name);

    /**
     * Trouver les clubs par responsable
     */
    List<Club> findByResponsable(String responsable);
}






