package com.cicd.observability.service;

import com.cicd.observability.model.Container;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Service;

import java.util.*;

@Service
public class ContainerService {

    private final List<Container> containers = new ArrayList<>();
    private final Random random = new Random();

    public ContainerService() {
        seed();
    }

    private void seed() {
        containers.add(new Container("c1", "api-gateway", "nginx:1.25-alpine", "running", "healthy", 12.4, 128, 512, 432000, 0, "production"));
        containers.add(new Container("c2", "auth-service", "auth-service:2.1.0", "running", "healthy", 8.2, 256, 512, 432000, 0, "production"));
        containers.add(new Container("c3", "payment-service", "payment-service:1.8.3", "running", "healthy", 22.1, 310, 512, 86400, 1, "production"));
        containers.add(new Container("c4", "user-service", "user-service:3.0.1", "running", "healthy", 5.7, 180, 512, 604800, 0, "production"));
        containers.add(new Container("c5", "notification-worker", "notif-worker:1.2.0", "running", "healthy", 3.1, 96, 256, 259200, 0, "production"));
        containers.add(new Container("c6", "postgres-primary", "postgres:15-alpine", "running", "healthy", 18.9, 420, 1024, 2592000, 0, "production"));
        containers.add(new Container("c7", "redis-cache", "redis:7-alpine", "running", "healthy", 2.3, 64, 256, 2592000, 0, "production"));
        containers.add(new Container("c8", "auth-service-staging", "auth-service:2.2.0-rc1", "running", "starting", 15.0, 200, 512, 3600, 3, "staging"));
        containers.add(new Container("c9", "payment-service-staging", "payment-service:1.9.0-rc2", "restarting", "unhealthy", 0.0, 0, 512, 120, 7, "staging"));
        containers.add(new Container("c10", "prometheus", "prom/prometheus:v2.50.0", "running", "healthy", 4.5, 180, 512, 86400, 0, "production"));
        containers.add(new Container("c11", "grafana", "grafana/grafana:10.3.0", "running", "healthy", 1.8, 95, 256, 86400, 0, "production"));
        containers.add(new Container("c12", "log-aggregator", "fluent/fluent-bit:2.2", "stopped", "unhealthy", 0.0, 0, 128, 0, 2, "staging"));
    }

    public List<Container> getAll() {
        return Collections.unmodifiableList(containers);
    }

    public Map<String, Object> getSummary() {
        long running = containers.stream().filter(c -> "running".equals(c.getStatus())).count();
        long unhealthy = containers.stream().filter(c -> "unhealthy".equals(c.getHealth())).count();
        long stopped = containers.stream().filter(c -> "stopped".equals(c.getStatus()) || "exited".equals(c.getStatus())).count();
        double avgCpu = containers.stream().mapToDouble(Container::getCpuPercent).average().orElse(0);

        Map<String, Object> summary = new LinkedHashMap<>();
        summary.put("total", containers.size());
        summary.put("running", running);
        summary.put("stopped", stopped);
        summary.put("unhealthy", unhealthy);
        summary.put("avgCpu", Math.round(avgCpu * 10.0) / 10.0);
        return summary;
    }

    @Scheduled(fixedDelay = 5000)
    public void simulateMetricsFluctuation() {
        for (int i = 0; i < containers.size(); i++) {
            Container c = containers.get(i);
            if (!"running".equals(c.getStatus())) continue;

            double newCpu = Math.max(0.5, Math.min(95.0, c.getCpuPercent() + (random.nextGaussian() * 3)));
            double newMem = Math.max(10, Math.min(c.getMemoryLimitMb() * 0.95, c.getMemoryUsageMb() + (random.nextGaussian() * 5)));
            c.setCpuPercent(Math.round(newCpu * 10.0) / 10.0);
            c.setMemoryUsageMb(Math.round(newMem * 10.0) / 10.0);

            // Occasionally flip unhealthy container health
            if ("c9".equals(c.getId()) && random.nextDouble() < 0.2) {
                c.setRestartCount(c.getRestartCount() + 1);
            }
        }
    }
}
