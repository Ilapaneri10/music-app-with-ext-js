package com.musicapp.service;

import com.musicapp.model.User;
import com.musicapp.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.security.crypto.password.PasswordEncoder; // Added import
import org.springframework.stereotype.Service;

import java.util.Map;
import java.util.Optional;

@Service
public class PasswordResetService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    @Autowired
    public PasswordResetService(UserRepository userRepository, PasswordEncoder passwordEncoder) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
    }

    /**
     * Handles the first step of password reset.
     * @param identifier The username or email.
     * @return A map with success status and the user's security question.
     */
    public Map<String, Object> handleIdentification(String identifier) {
        User user = findUserByIdentifier(identifier);
        return Map.of(
            "success", true,
            "question", user.getSecurityQuestion()
        );
    }

    /**
     * Verifies the user's answer to the security question.
     * @param username The user's username.
     * @param answer The answer provided by the user.
     * @return A map indicating if the verification was successful.
     */
    public Map<String, Object> verifySecurityAnswer(String username, String answer) {
        User user = findUserByIdentifier(username);
        boolean isCorrect = answer.equalsIgnoreCase(user.getSecurityAnswer());

        if (!isCorrect) {
            return Map.of("success", false, "message", "Incorrect answer.");
        }

        return Map.of("success", true);
    }

    /**
     * Resets the user's password.
     * @param username The user's username.
     * @param newPassword The new password.
     * @return A map indicating if the password reset was successful.
     */
    public Map<String, Object> resetPassword(String username, String newPassword) {
        User user = findUserByIdentifier(username);
        user.setPassword(passwordEncoder.encode(newPassword)); // Encrypt and set new password
        userRepository.save(user); // Save the updated user

        return Map.of("success", true, "message", "Password reset successfully.");
    }

    /**
     * Single, consistent method for fetching a user from the database.
     * @param identifier The username or email.
     * @return The User object.
     * @throws UsernameNotFoundException if the user is not found.
     */
    private User findUserByIdentifier(String identifier) {
        return userRepository.findByUsername(identifier)
                .orElseThrow(() -> new UsernameNotFoundException("User not found with identifier: " + identifier));
    }
}
