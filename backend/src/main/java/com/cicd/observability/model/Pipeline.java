package com.cicd.observability.model;

import java.util.List;

public class Pipeline {
    private String id;
    private String name;
    private String repo;
    private String branch;
    private String status; // running, success, failed, cancelled
    private String triggeredBy;
    private String triggeredAt;
    private long durationSeconds;
    private String commitHash;
    private String commitMessage;
    private List<Stage> stages;

    public Pipeline() {}

    public Pipeline(String id, String name, String repo, String branch, String status,
                    String triggeredBy, String triggeredAt, long durationSeconds,
                    String commitHash, String commitMessage, List<Stage> stages) {
        this.id = id;
        this.name = name;
        this.repo = repo;
        this.branch = branch;
        this.status = status;
        this.triggeredBy = triggeredBy;
        this.triggeredAt = triggeredAt;
        this.durationSeconds = durationSeconds;
        this.commitHash = commitHash;
        this.commitMessage = commitMessage;
        this.stages = stages;
    }

    public static class Stage {
        private String name;
        private String status;
        private long durationSeconds;

        public Stage(String name, String status, long durationSeconds) {
            this.name = name;
            this.status = status;
            this.durationSeconds = durationSeconds;
        }

        public String getName() { return name; }
        public String getStatus() { return status; }
        public long getDurationSeconds() { return durationSeconds; }
    }

    public String getId() { return id; }
    public String getName() { return name; }
    public String getRepo() { return repo; }
    public String getBranch() { return branch; }
    public String getStatus() { return status; }
    public String getTriggeredBy() { return triggeredBy; }
    public String getTriggeredAt() { return triggeredAt; }
    public long getDurationSeconds() { return durationSeconds; }
    public String getCommitHash() { return commitHash; }
    public String getCommitMessage() { return commitMessage; }
    public List<Stage> getStages() { return stages; }
}
