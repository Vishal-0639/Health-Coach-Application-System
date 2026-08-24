package com.example.healthcoachapplicationsystem.dto;

import com.example.healthcoachapplicationsystem.enums.Role;
import lombok.Builder;
import lombok.Data;

@Data
@Builder
public class UserResponse {
    private Long id;
    private String name;
    private String email;
    private Role role;
}
