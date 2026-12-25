package com.medai.backend_springboot.service;

import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

@Service
public class PythonMLService {

    private final RestTemplate restTemplate = new RestTemplate();

    public String getPredictions() {

        String url = "http://127.0.0.1:5000/predict";

        return restTemplate.getForObject(url, String.class);
    }
}