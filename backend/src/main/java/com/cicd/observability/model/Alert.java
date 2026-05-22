package com.cicd.observability.model;

public class Alert {
    private String id;
    private String title;
    private String description;
    private String severity; // critical, warning, info
    private String status; // firing, resolved
    private String source; // container name or pipeline name
    private String firedAt;
    private String resolvedAt;

    public Alert() {}

    public Alert(String id, String title, String description, String severity,
                 String status, String source, String firedAt, String resolvedAt) {
        this.id = id;
        this.title = title;
        this.description = description;
        this.severity = severity;
        this.status = status;
        this.source = source;
        this.firedAt = firedAt;
        this.resolvedAt = resolvedAt;
    }

    public String getId() { return id; }
    public String getTitle() { return title; }
    public String getDescription() { return description; }
    public String getSeverity() { return severity; }
    public String getStatus() { return status; }
    public String getSource() { return source; }
    public String getFiredAt() { return firedAt; }
    public String getResolvedAt() { return resolvedAt; }
    public void setStatus(String status) { this.status = status; }
    public void setResolvedAt(String resolvedAt) { this.resolvedAt = resolvedAt; }
}
