package com.panchayat_service.repository;

import com.panchayat_service.model.Notification;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface NotificationRepository extends JpaRepository<Notification, Long> {
    List<Notification> findByTargetAudience(String targetAudience);
    List<Notification> findByIsRead(Boolean isRead);
}
