package com.example.healthcoachapplicationsystem.service;

import com.example.healthcoachapplicationsystem.config.security.JwtTokenProvider;
import com.example.healthcoachapplicationsystem.dto.LoginRequest;
import com.example.healthcoachapplicationsystem.dto.UserRequest;
import com.example.healthcoachapplicationsystem.dto.UserResponse;
import com.example.healthcoachapplicationsystem.exception.BadRequestException;
import com.example.healthcoachapplicationsystem.mapper.UserMapper;
import com.example.healthcoachapplicationsystem.model.Users;
import com.example.healthcoachapplicationsystem.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.AuthenticationException;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import com.example.healthcoachapplicationsystem.dto.LoginResponse;

@Service
public class AuthService {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private UserMapper userMapper;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @Autowired
    private AuthenticationManager authenticationManager;

    @Autowired
    private JwtTokenProvider tokenProvider;

    public UserResponse register(UserRequest request) {
        if (userRepository.findByEmail(request.getEmail()).isPresent()) {
            throw new BadRequestException("Email is already registered");
        }

        Users user = userMapper.toEntity(request);
        user.setRole(com.example.healthcoachapplicationsystem.enums.Role.APPLICANT);
        user.setPasswordHash(passwordEncoder.encode(request.getPassword()));

        user = userRepository.save(user);
        return userMapper.toResponse(user);
    }

    public LoginResponse login(LoginRequest request) {
        Authentication authentication;
        try {
            authentication = authenticationManager.authenticate(
                    new UsernamePasswordAuthenticationToken(request.getEmail(), request.getPassword())
            );
        } catch (AuthenticationException ex) {
            throw new BadRequestException("Invalid email or password");
        }

        SecurityContextHolder.getContext().setAuthentication(authentication);
        String token = tokenProvider.generateToken(authentication);

        Users user = userRepository.findByEmail(request.getEmail())
                .orElseThrow(() -> new BadRequestException("User not found"));

        return new LoginResponse(
                token,
                "Bearer",
                user.getRole().name(),
                user.getEmail()
        );
    }
}
