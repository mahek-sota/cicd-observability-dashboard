package com.cicd.observability.controller;

import com.cicd.observability.service.MetricsService;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/metrics")
public class MetricsController {

    private final MetricsService metricsService;

    public MetricsController(MetricsService metricsService) {
        this.metricsService = metricsService;
    }

    @GetMapping("/history")
    public Object getHistory() {
        return metricsService.getHistory();
    }

    @GetMapping("/current")
    public Map<String, Object> getCurrent() {
        return metricsService.getCurrent();
    }
}
