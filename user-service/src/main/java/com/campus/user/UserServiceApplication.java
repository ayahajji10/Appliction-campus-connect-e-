package com.campus.user;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.cloud.client.discovery.EnableDiscoveryClient;
import org.springframework.cloud.openfeign.EnableFeignClients;
import org.springframework.context.annotation.Bean;
import org.springframework.web.reactive.function.client.WebClient;

/**
 * Service de gestion des utilisateurs et notifications
 * F9 : Inscription et connexion des utilisateurs
 * F10 : Gérer les rôles (étudiant / admin / club)
 * F11 : Modifier les informations d'un utilisateur
 * F12 : Envoyer des notifications (email ou push)
 */
@SpringBootApplication
@EnableDiscoveryClient // Enregistre ce service auprès du serveur Eureka
@EnableFeignClients    // Permet l'utilisation des clients Feign pour les appels inter-services
public class UserServiceApplication {

    public static void main(String[] args) {
        SpringApplication.run(UserServiceApplication.class, args);
    }

    /**
     * Bean WebClient pour les appels HTTP réactifs
     */
    @Bean
    public WebClient.Builder webClientBuilder() {
        return WebClient.builder();
    }
}



