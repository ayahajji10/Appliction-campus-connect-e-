package com.campus.event;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.cloud.openfeign.EnableFeignClients;

/**
 * Service de gestion des événements universitaires
 * F5 : Créer, modifier, supprimer un événement
 * F6 : Lister les événements par date / club
 * F7 : Associer un événement à un club
 * F8 : Consommer les données des clubs via FeignClient
 */
@SpringBootApplication
@EnableFeignClients
public class EventServiceApplication {

    public static void main(String[] args) {
        SpringApplication.run(EventServiceApplication.class, args);
    }
}






