package com.cicd.observability.model;

public class Container {
    private String id;
    private String name;
    private String image;
    private String status; // running, stopped, restarting, exited
    private String health; // healthy, unhealthy, starting
    private double cpuPercent;
    private double memoryUsageMb;
    private double memoryLimitMb;
    private long uptimeSeconds;
    private int restartCount;
    private String environment; // production, staging, dev

    public Container() {}

    public Container(String id, String name, String image, String status, String health,
                     double cpuPercent, double memoryUsageMb, double memoryLimitMb,
                     long uptimeSeconds, int restartCount, String environment) {
        this.id = id;
        this.name = name;
        this.image = image;
        this.status = status;
        this.health = health;
        this.cpuPercent = cpuPercent;
        this.memoryUsageMb = memoryUsageMb;
        this.memoryLimitMb = memoryLimitMb;
        this.uptimeSeconds = uptimeSeconds;
        this.restartCount = restartCount;
        this.environment = environment;
    }

    public String getId() { return id; }
    public String getName() { return name; }
    public String getImage() { return image; }
    public String getStatus() { return status; }
    public String getHealth() { return health; }
    public double getCpuPercent() { return cpuPercent; }
    public double getMemoryUsageMb() { return memoryUsageMb; }
    public double getMemoryLimitMb() { return memoryLimitMb; }
    public long getUptimeSeconds() { return uptimeSeconds; }
    public int getRestartCount() { return restartCount; }
    public String getEnvironment() { return environment; }

    public void setCpuPercent(double cpuPercent) { this.cpuPercent = cpuPercent; }
    public void setMemoryUsageMb(double memoryUsageMb) { this.memoryUsageMb = memoryUsageMb; }
    public void setHealth(String health) { this.health = health; }
    public void setStatus(String status) { this.status = status; }
    public void setRestartCount(int restartCount) { this.restartCount = restartCount; }
}
