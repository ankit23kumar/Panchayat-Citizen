package com.panchayat_service.service;

import com.panchayat_service.model.Notification;
import com.panchayat_service.repository.NotificationRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class NotificationService {

    @Autowired
    private NotificationRepository notificationRepository;

    /**
     * Create a new notification.
     * @param notification The notification object to be created.
     * @return Created notification object.
     */
    public Notification createNotification(Notification notification) {
        return notificationRepository.save(notification);
    }

    /**
     * Retrieve all notifications.
     * @return List of all notifications.
     */
    public List<Notification> getNotifications() {
        return notificationRepository.findAll();
    }

    /**
     * Mark a notification as read.
     * @param id The ID of the notification to mark as read.
     * @throws RuntimeException if the notification is not found.
     */
    @Transactional
    public void markAsRead(Long id) {
        Notification notification = notificationRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Notification with ID " + id + " not found!"));
        
        notification.setIsRead(true);
        notificationRepository.save(notification);
    }

    /**
     * Delete a notification by its ID.
     * @param id The ID of the notification to be deleted.
     * @throws RuntimeException if the notification is not found.
     */
    @Transactional
    public void deleteNotification(Long id) {
        if (!notificationRepository.existsById(id)) {
            throw new RuntimeException("Notification with ID " + id + " not found!");
        }
        notificationRepository.deleteById(id);
    }
}
