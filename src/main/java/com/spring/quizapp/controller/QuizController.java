package com.spring.quizapp.controller;

import com.spring.quizapp.dto.QuizQuestionResponseDTO;
import com.spring.quizapp.dto.QuizResultResponseDTO;
import com.spring.quizapp.dto.QuizSubmitRequestDTO;
import com.spring.quizapp.model.QuizQuestion;
import com.spring.quizapp.service.QuizService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/quiz")
public class QuizController {

    private final QuizService quizService;

    public QuizController(QuizService quizService) {
        this.quizService = quizService;
    }


    @GetMapping("/questions")
    public ResponseEntity<List<QuizQuestionResponseDTO>> getQuestions() {
        return ResponseEntity.ok(quizService.getQuizQuestions());
    }


    @PostMapping("/submit")
    public ResponseEntity<QuizResultResponseDTO> submitQuiz(
            @RequestBody QuizSubmitRequestDTO request) {

        QuizResultResponseDTO result =
                quizService.submitQuiz(request.getAnswers());

        return ResponseEntity.ok(result);
    }


    @PostMapping("/question")
    public ResponseEntity<Void> addQuestion(
            @RequestBody QuizQuestion question) {

        quizService.addQuestion(question);
        return ResponseEntity.status(HttpStatus.CREATED).build();
    }
}
