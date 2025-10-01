package com.panchayat_service.service;

import com.panchayat_service.model.ServiceRequest;
import com.panchayat_service.repository.ServiceRequestRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ServiceRequestService {

    @Autowired
    private ServiceRequestRepository requestRepository;

    /**
     * Create a new service request.
     * @param request The service request to be created.
     * @return The created service request.
     */
    public ServiceRequest createRequest(ServiceRequest request) {
        return requestRepository.save(request);
    }

    /**
     * Fetch all service requests for a specific user.
     * @param userId The ID of the user whose requests are to be fetched.
     * @return A list of service requests for the user.
     */
    public List<ServiceRequest> getRequestsByUserId(Long userId) {
        return requestRepository.findByUserId(userId);
    }

    /**
     * Retrieve all service requests.
     * @return A list of all service requests.
     */
    public List<ServiceRequest> getAllRequests() {
        return requestRepository.findAll();
    }

    /**
     * Add a response and status to a service request.
     * @param requestId The ID of the service request to be updated.
     * @param response The response to be added.
     * @param status The status to be updated.
     * @return The updated service request.
     * @throws RuntimeException if the request is not found.
     */
    public ServiceRequest respondToRequest(Long requestId, String response, String status) {
        ServiceRequest request = requestRepository.findById(requestId)
                .orElseThrow(() -> new RuntimeException("Request not found with ID: " + requestId));

        request.setResponse(response);
        request.setStatus(status);

        return requestRepository.save(request);
    }
}
