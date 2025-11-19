package com.musicapp.controller;

import java.util.Collections;
import java.util.Map;

import java.util.List;
import java.util.stream.Collectors;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("api/auth")
public class AuthController {

   @PostMapping("/login")
    public ResponseEntity<Map<String, Object>> onLoginSuccess(@AuthenticationPrincipal UserDetails userDetails) {
        
	   List<String> roles = userDetails.getAuthorities().stream()
                                .map(authority -> authority.getAuthority())
                                .collect(Collectors.toList());

        Map<String, Object> response = Map.of(
            "success", true,
            "user", Map.of(
                "username", userDetails.getUsername(),
                "roles", roles
            )
        );
        return ResponseEntity.ok(response);
    }
}