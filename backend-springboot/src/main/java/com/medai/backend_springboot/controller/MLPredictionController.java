package com.medai.backend_springboot.controller;

import com.medai.backend_springboot.service.PythonMLService;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/ml")
public class MLPredictionController {

    private final PythonMLService pythonMLService;

    public MLPredictionController(PythonMLService pythonMLService) {
        this.pythonMLService = pythonMLService;
    }

    @GetMapping("/predictions")
    public String getMLPredictions() {
        return pythonMLService.getPredictions();
    }
}