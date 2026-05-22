package com.cicd.observability.service;

import com.cicd.observability.model.Alert;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Service;

import java.time.Instant;
import java.time.temporal.ChronoUnit;
import java.util.*;

@Service
public class AlertService {

    private final List<Alert> alerts = new ArrayList<>();
    private final Random random = new Random();
    private int idCounter = 10;

    public AlertService() {
        seed();
    }

    private void seed() {
        alerts.add(new Alert("1", "Container Restarting Repeatedly",
            "payment-service-staging has restarted 7 times in the last hour. OOMKill suspected.",
            "critical", "firing", "payment-service-staging",
            Instant.now().minus(23, ChronoUnit.MINUTES).toString(), null));

        alerts.add(new Alert("2", "High CPU Usage",
            "payment-service CPU usage has exceeded 80% for more than 5 minutes.",
            "warning", "firing", "payment-service",
            Instant.now().minus(8, ChronoUnit.MINUTES).toString(), null));

        alerts.add(new Alert("3", "Pipeline Failure Rate Elevated",
            "auth-service pipeline has failed 3 consecutive times on the develop branch.",
            "warning", "firing", "auth-service CI",
            Instant.now().minus(45, ChronoUnit.MINUTES).toString(), null));

        alerts.add(new Alert("4", "Container Health Check Failing",
            "log-aggregator health endpoint returning 503. Container marked as unhealthy.",
            "critical", "firing", "log-aggregator",
            Instant.now().minus(2, ChronoUnit.HOURS).toString(), null));

        alerts.add(new Alert("5", "Memory Usage High",
            "postgres-primary memory usage is at 82% of limit (420MB / 512MB).",
            "warning", "firing", "postgres-primary",
            Instant.now().minus(15, ChronoUnit.MINUTES).toString(), null));

        alerts.add(new Alert("6", "Deployment Completed",
            "user-service v3.0.1 deployed to production successfully.",
            "info", "resolved", "user-service CI",
            Instant.now().minus(3, ChronoUnit.HOURS).toString(),
            Instant.now().minus(3, ChronoUnit.HOURS).minus(5, ChronoUnit.MINUTES).toString()));

        alerts.add(new Alert("7", "Container OOM Killed",
            "auth-service-staging was OOM killed. Restarted with increased memory limit.",
            "critical", "resolved", "auth-service-staging",
            Instant.now().minus(6, ChronoUnit.HOURS).toString(),
            Instant.now().minus(5, ChronoUnit.HOURS).minus(45, ChronoUnit.MINUTES).toString()));
    }

    public List<Alert> getAll() {
        return Collections.unmodifiableList(alerts);
    }

    public List<Alert> getFiring() {
        return alerts.stream().filter(a -> "firing".equals(a.getStatus())).toList();
    }

    public Map<String, Object> getSummary() {
        long critical = alerts.stream().filter(a -> "firing".equals(a.getStatus()) && "critical".equals(a.getSeverity())).count();
        long warning = alerts.stream().filter(a -> "firing".equals(a.getStatus()) && "warning".equals(a.getSeverity())).count();
        long info = alerts.stream().filter(a -> "firing".equals(a.getStatus()) && "info".equals(a.getSeverity())).count();
        long total = alerts.stream().filter(a -> "firing".equals(a.getStatus())).count();

        Map<String, Object> summary = new LinkedHashMap<>();
        summary.put("total", total);
        summary.put("critical", critical);
        summary.put("warning", warning);
        summary.put("info", info);
        return summary;
    }

    @Scheduled(fixedDelay = 30000)
    public void simulateAlertActivity() {
        // Occasionally auto-resolve an old warning
        alerts.stream()
            .filter(a -> "firing".equals(a.getStatus()) && "warning".equals(a.getSeverity()))
            .findFirst()
            .ifPresent(a -> {
                if (random.nextDouble() < 0.25) {
                    a.setStatus("resolved");
                    a.setResolvedAt(Instant.now().toString());
                }
            });

        // Occasionally generate a new alert
        if (random.nextDouble() < 0.2) {
            String[] titles = { "Slow Response Time Detected", "Disk Usage Warning", "Network Packet Loss", "Build Cache Miss Rate High" };
            String[] sources = { "api-gateway", "postgres-primary", "redis-cache", "notification-worker" };
            String title = titles[random.nextInt(titles.length)];
            String source = sources[random.nextInt(sources.length)];
            alerts.add(0, new Alert(
                String.valueOf(++idCounter), title,
                source + " is showing abnormal behavior. Please investigate.",
                random.nextDouble() < 0.4 ? "critical" : "warning",
                "firing", source, Instant.now().toString(), null
            ));
            if (alerts.size() > 20) alerts.remove(alerts.size() - 1);
        }
    }
}
