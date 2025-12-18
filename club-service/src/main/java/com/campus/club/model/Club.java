package com.campus.club.model;

import jakarta.persistence.*;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import java.time.LocalDateTime;
import java.util.HashSet;
import java.util.Set;

/**
 * Entité Club représentant un club universitaire
 */
@Entity
@Table(name = "clubs")
public class Club {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @NotBlank(message = "Le nom du club est obligatoire")
    @Size(min = 3, max = 100, message = "Le nom doit contenir entre 3 et 100 caractères")
    @Column(nullable = false, unique = true)
    private String name;

    @Size(max = 500, message = "La description ne peut pas dépasser 500 caractères")
    @Column(length = 500)
    private String description;

    @NotBlank(message = "Le responsable est obligatoire")
    @Column(nullable = false)
    private String responsable;

    @Column(name = "date_creation")
    private LocalDateTime dateCreation;

    @Column(name = "nombre_membres")
    private Integer nombreMembres = 0;

    @ElementCollection
    @CollectionTable(name = "club_activities", joinColumns = @JoinColumn(name = "club_id"))
    @Column(name = "activity")
    private Set<String> activities = new HashSet<>();

    @ElementCollection
    @CollectionTable(name = "club_members", joinColumns = @JoinColumn(name = "club_id"))
    @Column(name = "user_id")
    private Set<Long> members = new HashSet<>();

    // Constructeurs
    public Club() {
        this.dateCreation = LocalDateTime.now();
    }

    public Club(String name, String description, String responsable) {
        this();
        this.name = name;
        this.description = description;
        this.responsable = responsable;
    }

    // Getters et Setters
    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public String getResponsable() {
        return responsable;
    }

    public void setResponsable(String responsable) {
        this.responsable = responsable;
    }

    public LocalDateTime getDateCreation() {
        return dateCreation;
    }

    public void setDateCreation(LocalDateTime dateCreation) {
        this.dateCreation = dateCreation;
    }

    public Integer getNombreMembres() {
        return nombreMembres;
    }

    public void setNombreMembres(Integer nombreMembres) {
        this.nombreMembres = nombreMembres;
    }

    public Set<String> getActivities() {
        return activities;
    }

    public void setActivities(Set<String> activities) {
        this.activities = activities;
    }

    public Set<Long> getMembers() {
        return members;
    }

    public void setMembers(Set<Long> members) {
        this.members = members;
    }

    // Méthodes utilitaires
    public void addMember(Long userId) {
        if (this.members == null) {
            this.members = new HashSet<>();
        }
        this.members.add(userId);
        this.nombreMembres = this.members.size();
    }

    public void removeMember(Long userId) {
        if (this.members != null) {
            this.members.remove(userId);
            this.nombreMembres = this.members.size();
        }
    }

    public void addActivity(String activity) {
        if (this.activities == null) {
            this.activities = new HashSet<>();
        }
        this.activities.add(activity);
    }
}






