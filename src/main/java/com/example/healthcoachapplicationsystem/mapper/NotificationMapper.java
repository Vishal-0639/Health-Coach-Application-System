package com.example.healthcoachapplicationsystem.mapper;

import com.example.healthcoachapplicationsystem.dto.NotificationResponse;
import com.example.healthcoachapplicationsystem.model.Notification;
import org.springframework.stereotype.Component;

@Component
public class NotificationMapper {

    public NotificationResponse toResponse(Notification notification) {
        if (notification == null) {
            return null;
        }
        return NotificationResponse.builder()
                .id(notification.getId())
                .applicationId(notification.getApplication() != null ? notification.getApplication().getId() : null)
                .message(notification.getMessage())
                .isRead(notification.getIsRead())
                .createdAt(notification.getCreatedAt())
                .build();
    }
}
