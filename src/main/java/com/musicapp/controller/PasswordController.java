package com.musicapp.controller;

import java.util.Map;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.musicapp.service.PasswordResetService;

@RestController
@RequestMapping("/api/password")
public class PasswordController {

    private final PasswordResetService passwordResetService;

    public PasswordController(PasswordResetService passwordResetService) {
        this.passwordResetService = passwordResetService;
    }

    @PostMapping("/identify")
    public ResponseEntity<Map<String, Object>> identifyUser(@RequestBody Map<String, Object> payload) {
        String identifier = (String) payload.get("username");
        Map<String, Object> response = passwordResetService.handleIdentification(identifier);
        return ResponseEntity.ok(response);
    }

    @PostMapping("/verify-answer")
    public ResponseEntity<Map<String, Object>> verifyAnswer(@RequestBody Map<String, Object> payload) {
        String username = (String) payload.get("username");
        String answer = (String) payload.get("securityAnswer");
        Map<String, Object> response = passwordResetService.verifySecurityAnswer(username, answer);
        return ResponseEntity.ok(response);
    }

    @PostMapping("/reset")
    public ResponseEntity<Map<String, Object>> resetPassword(@RequestBody Map<String, Object> payload) {
        String username = (String) payload.get("username");
        String newPassword = (String) payload.get("newPassword");
        Map<String, Object> response = passwordResetService.resetPassword(username, newPassword);
        return ResponseEntity.ok(response);
    }
}
