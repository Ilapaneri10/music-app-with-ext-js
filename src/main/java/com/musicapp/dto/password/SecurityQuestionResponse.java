package com.musicapp.dto.password;

public class SecurityQuestionResponse {
    private String question;

    public SecurityQuestionResponse(String question) {
        this.question = question;
    }

    public String getQuestion() {
        return question;
    }

    public void setQuestion(String question) {
        this.question = question;
    }
}