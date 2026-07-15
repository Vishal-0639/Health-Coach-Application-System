package com.example.healthcoachapplicationsystem.controller;

import com.example.healthcoachapplicationsystem.dto.LoginRequest;
import com.example.healthcoachapplicationsystem.dto.UserRequest;
import com.example.healthcoachapplicationsystem.dto.UserResponse;
import com.example.healthcoachapplicationsystem.service.AuthService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import com.example.healthcoachapplicationsystem.dto.LoginResponse;

@RestController
@RequestMapping("/auth")
public class AuthController {

    @Autowired
    private AuthService authService;

    @PostMapping("/register")
    public ResponseEntity<java.util.Map<String, String>> register(@Valid @RequestBody UserRequest request) {
        authService.register(request);
        java.util.Map<String, String> response = new java.util.HashMap<>();
        response.put("message", "User registered successfully.");
        return ResponseEntity.ok(response);
    }

    @PostMapping("/login")
    public ResponseEntity<LoginResponse> login(@Valid @RequestBody LoginRequest request) {
        return ResponseEntity.ok(authService.login(request));
    }
}
