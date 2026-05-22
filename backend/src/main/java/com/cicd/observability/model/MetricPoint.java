package com.cicd.observability.model;

public class MetricPoint {
    private long timestamp;
    private double cpu;
    private double memory;
    private double network;
    private int activePipelines;

    public MetricPoint(long timestamp, double cpu, double memory, double network, int activePipelines) {
        this.timestamp = timestamp;
        this.cpu = cpu;
        this.memory = memory;
        this.network = network;
        this.activePipelines = activePipelines;
    }

    public long getTimestamp() { return timestamp; }
    public double getCpu() { return cpu; }
    public double getMemory() { return memory; }
    public double getNetwork() { return network; }
    public int getActivePipelines() { return activePipelines; }
}
