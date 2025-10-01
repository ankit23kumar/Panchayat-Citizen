package com.panchayat_service.model;

import jakarta.persistence.*;
import lombok.*;

import java.time.LocalDateTime;

import com.fasterxml.jackson.annotation.JsonBackReference;

@Entity
@Data
@NoArgsConstructor
@AllArgsConstructor
public class ServiceRequest {
    @ManyToOne
    @JoinColumn(name = "user_id")
    @JsonBackReference
    private User user;


    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long service_id;

    // private Long userId;
    private String serviceType; // e.g., Birth Certificate, Complaint
    private String description;
    private String status; // Pending, Approved, Rejected   
    private String response; // New field to hold the admin's response

    private LocalDateTime createdDate = LocalDateTime.now();

    


    // Getter and Setter for response
    public String getResponse() {
        return response;
    }

    public void setResponse(String response) {
        this.response = response;
    }
}