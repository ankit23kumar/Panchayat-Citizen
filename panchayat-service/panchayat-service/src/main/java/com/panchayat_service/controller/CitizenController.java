package com.panchayat_service.controller;

import com.panchayat_service.model.User;
import com.panchayat_service.service.UserService;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;

@CrossOrigin(origins = "http://localhost:5173")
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
    public ResponseEntity<String> loginCitizen(@RequestBody User loginRequest) {
        userService.loginUser(loginRequest.getUsername(), loginRequest.getPassword());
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
}
