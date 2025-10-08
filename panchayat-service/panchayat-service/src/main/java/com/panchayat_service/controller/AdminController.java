package com.panchayat_service.controller;

import com.panchayat_service.model.Notification;
import com.panchayat_service.model.User;
import com.panchayat_service.service.NotificationService;
import com.panchayat_service.service.UserService;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.http.HttpStatus; // 1. ADD IMPORT
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@CrossOrigin(origins = "http://localhost:5173", allowCredentials = "true")
@RestController
@RequestMapping("/api/admin")
public class AdminController {

    private final UserService userService;
    private final NotificationService notificationService;
    private static final Logger logger = LoggerFactory.getLogger(AdminController.class);

    public AdminController(UserService userService, NotificationService notificationService) {
        this.userService = userService;
        this.notificationService = notificationService;
    }

    @PostMapping("/register")
    public ResponseEntity<User> registerAdmin(@RequestBody User admin) {
        admin.setRole("ADMIN");
        return ResponseEntity.ok(userService.registerUser(admin));
    }

    @PostMapping("/login")
    public ResponseEntity<String> loginAdmin() {
        return ResponseEntity.ok("Admin login successful");
    }

    @DeleteMapping("/delete")
    public ResponseEntity<String> deleteCurrentAdmin() {
        String username = getCurrentUsername();
        userService.deleteUser(username);
        return ResponseEntity.ok("Admin account deleted successfully");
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

    @GetMapping("/citizens")
    public ResponseEntity<List<User>> getAllCitizens() {
        List<User> citizens = userService.getUsersByRole("CITIZEN");
        return citizens.isEmpty() ? ResponseEntity.noContent().build() : ResponseEntity.ok(citizens);
    }
    
    @PostMapping("/notifications")
    public ResponseEntity<Notification> createNotification(@RequestBody Notification notification) {
        return ResponseEntity.ok(notificationService.createNotification(notification));
    }

    @GetMapping("/notifications")
    public ResponseEntity<List<Notification>> getNotifications() {
        return ResponseEntity.ok(notificationService.getNotifications());
    }

    @DeleteMapping("/notifications/{id}")
    public ResponseEntity<Void> deleteNotification(@PathVariable Long id) {
        notificationService.deleteNotification(id);
        return ResponseEntity.noContent().build();
    }

    private String getCurrentUsername() {
        Object principal = SecurityContextHolder.getContext().getAuthentication().getPrincipal();
        if (principal instanceof UserDetails) {
            UserDetails userDetails = (UserDetails) principal;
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