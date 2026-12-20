package com.shivgarjan.backend;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class HealthController {

    @GetMapping("/healthz")
    public String health() {
        return "Shivgarjan Tours & Travels Backend is Running Successfully!";
    }
}