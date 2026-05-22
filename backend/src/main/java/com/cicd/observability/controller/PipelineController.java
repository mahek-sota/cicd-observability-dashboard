package com.cicd.observability.controller;

import com.cicd.observability.service.PipelineService;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/pipelines")
public class PipelineController {

    private final PipelineService pipelineService;

    public PipelineController(PipelineService pipelineService) {
        this.pipelineService = pipelineService;
    }

    @GetMapping
    public Object getAll() {
        return pipelineService.getAll();
    }

    @GetMapping("/summary")
    public Map<String, Object> getSummary() {
        return pipelineService.getSummary();
    }
}
