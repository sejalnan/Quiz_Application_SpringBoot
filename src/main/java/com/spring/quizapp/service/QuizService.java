package com.spring.quizapp.service;

import com.spring.quizapp.dto.QuizQuestionResponseDTO;
import com.spring.quizapp.dto.QuizResultResponseDTO;
import com.spring.quizapp.model.QuizQuestion;
import com.spring.quizapp.repository.QuizRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Map;

@Service
public class QuizService {

    private final QuizRepository quizRepository;

    public QuizService(QuizRepository quizRepository) {
        this.quizRepository = quizRepository;
    }

    public List<QuizQuestionResponseDTO> getQuizQuestions() {
        return quizRepository.findAll().stream().map(q -> {
            QuizQuestionResponseDTO dto = new QuizQuestionResponseDTO();
            dto.setId(q.getId());
            dto.setQuestion(q.getQuestion());
            dto.setOptions(List.of(
                    q.getOptionA(),
                    q.getOptionB(),
                    q.getOptionC(),
                    q.getOptionD()
            ));
            return dto;
        }).toList();
    }

    public QuizResultResponseDTO submitQuiz(Map<Integer, String> answers) {
        int score = 0;

        for (Map.Entry<Integer, String> entry : answers.entrySet()) {
            QuizQuestion q = quizRepository.findById(entry.getKey());
            if (q.getCorrectOption().equalsIgnoreCase(entry.getValue())) {
                score++;
            }
        }
        return new QuizResultResponseDTO(score, answers.size());
    }

    public void addQuestion(QuizQuestion question) {
        quizRepository.save(question);
    }
}
