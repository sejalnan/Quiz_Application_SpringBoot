package com.spring.quizapp.dto;

public class QuizResultResponseDTO {
    private int score;
    private int total;

    public QuizResultResponseDTO(int score, int total) {
        this.score = score;
        this.total = total;
    }

    public int getScore() {
        return score;
    }

    public int getTotal() {
        return total;
    }
}
