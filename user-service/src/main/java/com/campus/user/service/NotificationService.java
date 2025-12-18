package com.campus.user.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.stereotype.Service;

/**
 * Service de notification (F12)
 * Envoie des notifications par email
 */
@Service
public class NotificationService {

    @Autowired(required = false)
    private JavaMailSender mailSender;

    /**
     * F12 : Envoyer une notification par email
     */
    public void sendEmailNotification(String to, String subject, String message) {
        if (mailSender != null) {
            SimpleMailMessage email = new SimpleMailMessage();
            email.setTo(to);
            email.setSubject(subject);
            email.setText(message);
            mailSender.send(email);
        } else {
            // Log si le service email n'est pas configuré
            System.out.println("Email notification (non configuré): " + to + " - " + subject);
        }
    }

    /**
     * Envoyer une notification push (simulé)
     */
    public void sendPushNotification(Long userId, String message) {
        // TODO: Implémenter les notifications push réelles
        System.out.println("Push notification to user " + userId + ": " + message);
    }
}






