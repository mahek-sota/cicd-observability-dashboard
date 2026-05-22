import type { Pipeline } from "../types";
import { StatusBadge } from "./StatusBadge";
import { formatDuration, formatRelative } from "../lib/format";

interface Props {
  pipeline: Pipeline;
}

export function PipelineRow({ pipeline }: Props) {
  return (
    <div className="pipeline-row">
      <div className="pipeline-head">
        <div className="pipeline-id">
          <StatusBadge status={pipeline.status} />
          <div>
            <div className="pipeline-name">{pipeline.name}</div>
            <div className="pipeline-meta">
              <code>{pipeline.repo}</code>
              <span>·</span>
              <span>{pipeline.branch}</span>
              <span>·</span>
              <code className="commit">{pipeline.commitHash}</code>
            </div>
          </div>
        </div>
        <div className="pipeline-side">
          <div className="pipeline-msg" title={pipeline.commitMessage}>
            {pipeline.commitMessage}
          </div>
          <div className="pipeline-stats">
            <span>{pipeline.triggeredBy}</span>
            <span>·</span>
            <span>{formatRelative(pipeline.triggeredAt)}</span>
            <span>·</span>
            <span>{formatDuration(pipeline.durationSeconds)}</span>
          </div>
        </div>
      </div>
      <div className="stage-track">
        {pipeline.stages.map((stage, i) => (
          <div key={i} className={`stage stage-${stage.status}`} title={`${stage.name} · ${stage.status}`}>
            <span className="stage-name">{stage.name}</span>
            {stage.durationSeconds > 0 && (
              <span className="stage-duration">{formatDuration(stage.durationSeconds)}</span>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
