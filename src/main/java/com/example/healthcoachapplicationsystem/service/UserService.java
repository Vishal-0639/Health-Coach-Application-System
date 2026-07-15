package com.example.healthcoachapplicationsystem.service;

import com.example.healthcoachapplicationsystem.dto.UserRequest;
import com.example.healthcoachapplicationsystem.dto.UserResponse;
import com.example.healthcoachapplicationsystem.exception.BadRequestException;
import com.example.healthcoachapplicationsystem.exception.ResourceNotFoundException;
import com.example.healthcoachapplicationsystem.mapper.UserMapper;
import com.example.healthcoachapplicationsystem.model.Users;
import com.example.healthcoachapplicationsystem.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class UserService {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private UserMapper userMapper;

    public List<UserResponse> getAllUsers() {
        return userRepository.findAll().stream()
                .map(userMapper::toResponse)
                .collect(Collectors.toList());
    }

    public UserResponse getUserById(Long id) {
        Users user = userRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("User not found with id: " + id));
        return userMapper.toResponse(user);
    }

    public UserResponse updateUserById(Long id, UserRequest request) {
        Users user = userRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("User not found with id: " + id));

        userRepository.findByEmail(request.getEmail()).ifPresent(existing -> {
            if (!existing.getId().equals(id)) {
                throw new BadRequestException("Email is already in use by another user");
            }
        });

        user.setName(request.getName());
        user.setEmail(request.getEmail());
        user.setRole(request.getRole());

        user = userRepository.save(user);
        return userMapper.toResponse(user);
    }

    public void deleteUserById(Long id) {
        Users user = userRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("User not found with id: " + id));
        userRepository.delete(user);
    }
}
