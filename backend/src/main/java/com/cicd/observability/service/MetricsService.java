package com.cicd.observability.service;

import com.cicd.observability.model.MetricPoint;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Service;

import java.time.Instant;
import java.util.*;

@Service
public class MetricsService {

    private final Deque<MetricPoint> history = new ArrayDeque<>();
    private final Random random = new Random();

    private double cpu = 42.0;
    private double memory = 58.0;
    private double network = 24.0;
    private int activePipelines = 1;

    public MetricsService() {
        // Pre-fill 30 minutes of history at 1-minute intervals
        long now = Instant.now().toEpochMilli();
        for (int i = 29; i >= 0; i--) {
            long ts = now - (i * 60_000L);
            history.addLast(new MetricPoint(ts,
                30 + random.nextDouble() * 40,
                45 + random.nextDouble() * 30,
                10 + random.nextDouble() * 50,
                random.nextInt(3)));
        }
    }

    public List<MetricPoint> getHistory() {
        return new ArrayList<>(history);
    }

    public Map<String, Object> getCurrent() {
        Map<String, Object> current = new LinkedHashMap<>();
        current.put("cpu", Math.round(cpu * 10.0) / 10.0);
        current.put("memory", Math.round(memory * 10.0) / 10.0);
        current.put("network", Math.round(network * 10.0) / 10.0);
        current.put("activePipelines", activePipelines);
        current.put("timestamp", Instant.now().toEpochMilli());
        return current;
    }

    @Scheduled(fixedDelay = 10000)
    public void tick() {
        cpu = clamp(cpu + random.nextGaussian() * 4, 5, 95);
        memory = clamp(memory + random.nextGaussian() * 2, 20, 90);
        network = clamp(network + random.nextGaussian() * 6, 1, 100);
        activePipelines = Math.max(0, activePipelines + (random.nextDouble() < 0.15 ? (random.nextBoolean() ? 1 : -1) : 0));

        MetricPoint point = new MetricPoint(
            Instant.now().toEpochMilli(),
            Math.round(cpu * 10.0) / 10.0,
            Math.round(memory * 10.0) / 10.0,
            Math.round(network * 10.0) / 10.0,
            activePipelines
        );
        history.addLast(point);
        if (history.size() > 60) history.pollFirst();
    }

    private double clamp(double val, double min, double max) {
        return Math.max(min, Math.min(max, val));
    }
}
