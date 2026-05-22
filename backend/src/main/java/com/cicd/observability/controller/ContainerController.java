package com.cicd.observability.controller;

import com.cicd.observability.service.ContainerService;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/containers")
public class ContainerController {

    private final ContainerService containerService;

    public ContainerController(ContainerService containerService) {
        this.containerService = containerService;
    }

    @GetMapping
    public Object getAll() {
        return containerService.getAll();
    }

    @GetMapping("/summary")
    public Map<String, Object> getSummary() {
        return containerService.getSummary();
    }
}
