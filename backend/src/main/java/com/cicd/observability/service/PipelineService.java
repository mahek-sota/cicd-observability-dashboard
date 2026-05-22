package com.cicd.observability.service;

import com.cicd.observability.model.Pipeline;
import com.cicd.observability.model.Pipeline.Stage;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Service;

import java.time.Instant;
import java.time.temporal.ChronoUnit;
import java.util.*;

@Service
public class PipelineService {

    private final List<Pipeline> pipelines = new ArrayList<>();
    private final Random random = new Random();

    private static final String[] REPOS = {
        "api-gateway", "auth-service", "payment-service", "user-service", "notification-service"
    };
    private static final String[] BRANCHES = { "main", "develop", "feature/oauth-refresh", "feature/rate-limit", "hotfix/null-check" };
    private static final String[] USERS = { "maheks", "jdoe", "asmith", "rchen", "github-actions[bot]" };
    private static final String[] COMMIT_MSGS = {
        "feat: add retry logic for downstream calls",
        "fix: null pointer in token refresh",
        "chore: bump dependencies",
        "refactor: extract validation logic",
        "feat: implement circuit breaker",
        "fix: memory leak in connection pool",
        "test: increase coverage for auth module"
    };

    public PipelineService() {
        seed();
    }

    private void seed() {
        for (int i = 0; i < 8; i++) {
            pipelines.add(generatePipeline(String.valueOf(100 + i), i == 0 ? "running" : randomStatus(), i));
        }
    }

    private String randomStatus() {
        double r = random.nextDouble();
        if (r < 0.6) return "success";
        if (r < 0.8) return "failed";
        if (r < 0.9) return "running";
        return "cancelled";
    }

    private Pipeline generatePipeline(String id, String status, int offsetMinutes) {
        String repo = REPOS[random.nextInt(REPOS.length)];
        String branch = BRANCHES[random.nextInt(BRANCHES.length)];
        String user = USERS[random.nextInt(USERS.length)];
        String msg = COMMIT_MSGS[random.nextInt(COMMIT_MSGS.length)];
        String hash = String.format("%07x", random.nextInt(0x10000000));
        long duration = 45 + random.nextInt(180);
        String triggeredAt = Instant.now().minus(offsetMinutes * 12L + random.nextInt(10), ChronoUnit.MINUTES).toString();

        List<Stage> stages = buildStages(status);

        return new Pipeline(id, repo + " CI", repo, branch, status, user, triggeredAt, duration, hash, msg, stages);
    }

    private List<Stage> buildStages(String pipelineStatus) {
        String[] stageNames = { "Checkout", "Build", "Test", "Security Scan", "Docker Build", "Deploy" };
        List<Stage> stages = new ArrayList<>();

        boolean failed = false;
        for (String name : stageNames) {
            if (failed) {
                stages.add(new Stage(name, "skipped", 0));
                continue;
            }
            String stageStatus;
            if (pipelineStatus.equals("running")) {
                if (stages.size() < 2) stageStatus = "success";
                else if (stages.size() == 2) stageStatus = "running";
                else stageStatus = "pending";
            } else if (pipelineStatus.equals("failed") && stages.size() == 2 + random.nextInt(3)) {
                stageStatus = "failed";
                failed = true;
            } else if (pipelineStatus.equals("success")) {
                stageStatus = "success";
            } else {
                stageStatus = "cancelled";
            }
            stages.add(new Stage(name, stageStatus, 5 + random.nextInt(40)));
        }
        return stages;
    }

    public List<Pipeline> getAll() {
        return Collections.unmodifiableList(pipelines);
    }

    public Map<String, Object> getSummary() {
        long running = pipelines.stream().filter(p -> "running".equals(p.getStatus())).count();
        long success = pipelines.stream().filter(p -> "success".equals(p.getStatus())).count();
        long failed = pipelines.stream().filter(p -> "failed".equals(p.getStatus())).count();
        double successRate = pipelines.isEmpty() ? 0 :
            (double) success / (pipelines.size() - running) * 100;

        Map<String, Object> summary = new LinkedHashMap<>();
        summary.put("running", running);
        summary.put("success", success);
        summary.put("failed", failed);
        summary.put("total", pipelines.size());
        summary.put("successRate", Math.round(successRate * 10.0) / 10.0);
        return summary;
    }

    @Scheduled(fixedDelay = 20000)
    public void simulatePipelineActivity() {
        // Finish running pipelines
        pipelines.stream()
            .filter(p -> "running".equals(p.getStatus()))
            .findFirst()
            .ifPresent(p -> {
                int idx = pipelines.indexOf(p);
                String outcome = random.nextDouble() < 0.8 ? "success" : "failed";
                pipelines.set(idx, generatePipeline(p.getId(), outcome, 0));
            });

        // Occasionally kick off a new pipeline
        if (random.nextDouble() < 0.3) {
            if (pipelines.size() >= 12) pipelines.remove(pipelines.size() - 1);
            pipelines.add(0, generatePipeline(String.valueOf(100 + random.nextInt(900)), "running", 0));
        }
    }
}
