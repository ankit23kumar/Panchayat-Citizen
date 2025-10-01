package com.panchayat_service.repository;

import com.panchayat_service.model.User;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface UserRepository extends JpaRepository<User, Long> {
    
    // Retrieve a user by their email
    Optional<User> findByEmail(String email);
    
    // Retrieve a user by their username
    Optional<User> findByUsername(String username);

    // Check if a username already exists
    boolean existsByUsername(String username);

    // Check if an email already exists
    boolean existsByEmail(String email);

    List<User> findByRole(String role);
}
