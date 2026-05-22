package com.cicd.observability.controller;

import com.cicd.observability.service.AlertService;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/alerts")
public class AlertController {

    private final AlertService alertService;

    public AlertController(AlertService alertService) {
        this.alertService = alertService;
    }

    @GetMapping
    public Object getAll() {
        return alertService.getAll();
    }

    @GetMapping("/firing")
    public Object getFiring() {
        return alertService.getFiring();
    }

    @GetMapping("/summary")
    public Map<String, Object> getSummary() {
        return alertService.getSummary();
    }
}
