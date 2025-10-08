package com.panchayat_service.controller;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.context.SecurityContextHolder; // 1. ADD IMPORT
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

import com.panchayat_service.model.User;
import com.panchayat_service.service.UserService;

@CrossOrigin(origins = "http://localhost:5173", allowCredentials = "true")
@RestController
@RequestMapping("/api/citizen")
public class CitizenController {

    private final UserService userService;
    private static final Logger logger = LoggerFactory.getLogger(CitizenController.class);

    public CitizenController(UserService userService) {
        this.userService = userService;
    }

    @PostMapping("/register")
    public ResponseEntity<User> registerCitizen(@RequestBody User citizen) {
        citizen.setRole("CITIZEN");
        return ResponseEntity.ok(userService.registerUser(citizen));
    }

    @PostMapping("/login")
    public ResponseEntity<String> loginCitizen() {
        return ResponseEntity.ok("Citizen login successful");
    }

    @DeleteMapping("/delete")
    public ResponseEntity<String> deleteCurrentCitizen() {
        String username = getCurrentUsername();
        userService.deleteUser(username);
        return ResponseEntity.ok("Citizen account deleted successfully");
    }

    @PutMapping("/update-profile/{id}")
    public ResponseEntity<User> updateProfile(@PathVariable Long id, @RequestBody User userDetails) {
        return ResponseEntity.ok(userService.updateUserDetails(id, userDetails));
    }

    @GetMapping("/profile")
    public ResponseEntity<User> getProfile() {
        String username = getCurrentUsername();
        return ResponseEntity.ok(userService.getUserByUsername(username));
    }

    private String getCurrentUsername() {
        Object principal = SecurityContextHolder.getContext().getAuthentication().getPrincipal();
        if (principal instanceof UserDetails userDetails) {
            return userDetails.getUsername();
        }
        logger.warn("Failed to retrieve authenticated username.");
        throw new RuntimeException("User not authenticated");
    }

    // 2. ADD EXCEPTION HANDLER METHOD
    @ExceptionHandler(IllegalArgumentException.class)
    @ResponseStatus(HttpStatus.BAD_REQUEST)
    public ResponseEntity<String> handleIllegalArgumentException(IllegalArgumentException ex) {
        // This will catch exceptions from the registerUser method (e.g., "Username already exists")
        // and return a 400 status with the specific error message.
        return ResponseEntity.badRequest().body(ex.getMessage());
    }
}