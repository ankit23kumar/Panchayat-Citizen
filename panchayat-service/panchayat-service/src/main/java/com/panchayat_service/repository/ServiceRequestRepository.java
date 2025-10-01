package com.panchayat_service.repository;

import com.panchayat_service.model.ServiceRequest;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface ServiceRequestRepository extends JpaRepository<ServiceRequest, Long> {

    // Find all service requests by user ID
    List<ServiceRequest> findByUserId(Long userId);
}
