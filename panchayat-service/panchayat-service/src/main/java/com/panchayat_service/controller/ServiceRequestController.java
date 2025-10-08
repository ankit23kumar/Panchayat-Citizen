package com.panchayat_service.controller;

import java.util.List;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.panchayat_service.model.ServiceRequest;
import com.panchayat_service.service.ServiceRequestService;

@CrossOrigin(origins = "http://localhost:5173")
@RestController
@RequestMapping("/api/services")
public class ServiceRequestController {

    private static final Logger logger = LoggerFactory.getLogger(ServiceRequestController.class);

    @Autowired
    private ServiceRequestService serviceRequestService;


    /**
     * Citizen: Get all service requests for a specific user.
     * @param userId The ID of the user whose requests are to be fetched.
     * @return ResponseEntity containing the list of service requests for the user.
     */
    @GetMapping("/user/{userId}")
    public ResponseEntity<List<ServiceRequest>> getRequestsByUserId(@PathVariable Long userId) {
        List<ServiceRequest> requests = serviceRequestService.getRequestsByUserId(userId);
        return ResponseEntity.ok(requests);
    }

    /**
     * Citizen: Create a new service request.
     * @param request The service request to be created.
     * @return ResponseEntity containing the created service request.
     */
    @PostMapping("/create")
    public ResponseEntity<ServiceRequest> createRequest(@RequestBody ServiceRequest request) {
        return ResponseEntity.ok(serviceRequestService.createRequest(request));
    }

    /**
     * Admin: Get all service requests.
     * @return ResponseEntity containing the list of all service requests.
     */
    @GetMapping("/all")
    public ResponseEntity<List<ServiceRequest>> getAllRequests() {
        return ResponseEntity.ok(serviceRequestService.getAllRequests());
    }

    /**
     * Admin: Respond to a service request.
     * @param id The ID of the service request.
     * @param response The response to be added.
     * @param status The status to be updated.
     * @return ResponseEntity containing the updated service request or an error message.
     */
    @PutMapping("/respond/{id}")
    public ResponseEntity<?> respondToRequest(
            @PathVariable("id") Long id,
            @RequestParam("response") String response,
            @RequestParam("status") String status
    ) {
        try {
            ServiceRequest request = serviceRequestService.respondToRequest(id, response, status);
            return ResponseEntity.ok(request);
        } catch (RuntimeException e) {
            logger.warn("Service request not found for ID: {}. Error: {}", id, e.getMessage());
            return ResponseEntity.status(404).body("Request not found: " + e.getMessage());
        } catch (Exception e) {
            // e.printStackTrace(); // Log the exception
            logger.error("An unexpected error occurred while responding to request ID: {}", id, e);
            return ResponseEntity.status(500).body("An unexpected error occurred: " + e.getMessage());
        }
    }
}
