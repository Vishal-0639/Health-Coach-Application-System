package com.example.healthcoachapplicationsystem.controller;

import com.example.healthcoachapplicationsystem.dto.UserRequest;
import com.example.healthcoachapplicationsystem.dto.UserResponse;
import com.example.healthcoachapplicationsystem.dto.UpdateProfileRequest;
import com.example.healthcoachapplicationsystem.dto.ChangePasswordRequest;
import com.example.healthcoachapplicationsystem.service.UserService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
public class UserController {

    @Autowired
    private UserService userService;

    @GetMapping({"/users", "/getUser"})
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<List<UserResponse>> getAllUsers() {
        return ResponseEntity.ok(userService.getAllUsers());
    }

    @GetMapping({"/users/{id}", "/getUserById/{id}"})
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<UserResponse> getUserById(@PathVariable Long id) {
        return ResponseEntity.ok(userService.getUserById(id));
    }

    @PostMapping("/users")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<UserResponse> createUser(@Valid @RequestBody UserRequest request) {
        return ResponseEntity.ok(userService.createUser(request));
    }

    @PreAuthorize("hasRole('ADMIN')")
    @PutMapping({"/users/{id}", "/updateUserById/{id}"})
    public ResponseEntity<UserResponse> updateUserById(@PathVariable Long id, @Valid @RequestBody UserRequest request) {
        return ResponseEntity.ok(userService.updateUserById(id, request));
    }

    @DeleteMapping("/users/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<Void> deleteUserById(@PathVariable Long id) {
        userService.deleteUserById(id);
        return ResponseEntity.noContent().build();
    }

    // CURRENT PROFILE ENDPOINTS
    @GetMapping("/users/me")
    @PreAuthorize("hasAnyRole('ADMIN', 'REVIEWER', 'APPLICANT')")
    public ResponseEntity<UserResponse> getCurrentUser() {
        return ResponseEntity.ok(userService.getCurrentUser());
    }

    @PutMapping("/users/me")
    @PreAuthorize("hasAnyRole('ADMIN', 'REVIEWER', 'APPLICANT')")
    public ResponseEntity<UserResponse> updateCurrentProfile(@Valid @RequestBody UpdateProfileRequest request) {
        return ResponseEntity.ok(userService.updateCurrentProfile(request));
    }

    @PutMapping("/users/me/password")
    @PreAuthorize("hasAnyRole('ADMIN', 'REVIEWER', 'APPLICANT')")
    public ResponseEntity<Void> changeCurrentPassword(@Valid @RequestBody ChangePasswordRequest request) {
        userService.changeCurrentPassword(request);
        return ResponseEntity.ok().build();
    }
}
