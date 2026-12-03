import { useEffect, useRef, useState } from "react";
import { X } from "lucide-react";
import { labSpecs } from "../content/labs";
import type { LabId } from "../content/labs";
import { AiPipelineSim } from "./labs/AiPipelineSim";
import { BleBeaconSim } from "./labs/BleBeaconSim";
import { CredifyVerifySim } from "./labs/CredifyVerifySim";
import { DisasterDrillSim } from "./labs/DisasterDrillSim";
import { PidSteeringSim } from "./labs/PidSteeringSim";
import { VrcookiezFlowSim } from "./labs/VrcookiezFlowSim";

const orderedLabIds: LabId[] = [
  "ai-product",
  "cookies",
  "beacon",
  "vehicle",
  "disaster",
  "credify",
];

type ArchitectureLabModalProps = {
  activeLab: LabId | null;
  onSelectLab: (labId: LabId) => void;
  onClose: () => void;
};

/**
 * Accessible Interactive Architecture Lab dialog allowing visitors to inspect
 * system data-flow layers and run live hardware/AI simulations.
 */
export function ArchitectureLabModal({
  activeLab,
  onSelectLab,
  onClose,
}: ArchitectureLabModalProps) {
  const [selectedNodeId, setSelectedNodeId] = useState<string | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!activeLab) return;
    setSelectedNodeId(labSpecs[activeLab].nodes[0]?.id ?? null);
    closeBtnRef.current?.focus();

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") onClose();
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeLab, onClose]);

  if (!activeLab) return null;

  const spec = labSpecs[activeLab];
  const activeNode =
    spec.nodes.find((n) => n.id === selectedNodeId) ?? spec.nodes[0];

  return (
    <div
      className="modal-backdrop"
      role="presentation"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        className="lab-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="lab-dialog-title"
      >
        <div className="lab-dialog-head">
          <div>
            <span className="eyebrow">{spec.code}</span>
            <h2 id="lab-dialog-title">{spec.title}</h2>
            <p className="muted" style={{ margin: "0.35rem 0 0", fontSize: "0.9rem" }}>
              {spec.subtitle}
            </p>
          </div>
          <button
            ref={closeBtnRef}
            type="button"
            className="modal-close-btn"
            onClick={onClose}
            aria-label="Close architecture lab"
          >
            <X size={18} aria-hidden="true" />
          </button>
        </div>

        <div className="lab-tabs" role="tablist" aria-label="Select architecture lab">
          {orderedLabIds.map((id) => (
            <button
              key={id}
              type="button"
              role="tab"
              aria-selected={id === activeLab}
              className="lab-tab"
              onClick={() => {
                onSelectLab(id);
                setSelectedNodeId(labSpecs[id].nodes[0]?.id ?? null);
              }}
            >
              {labSpecs[id].code.split("//")[1]?.trim() ?? id}
            </button>
          ))}
        </div>

        <div>
          <span className="eyebrow">System Architecture Nodes (Click to inspect)</span>
          <div className="sim-pipeline-nodes" style={{ marginTop: "0.65rem" }}>
            {spec.nodes.map((node) => (
              <button
                key={node.id}
                type="button"
                className={`sim-node${node.id === activeNode.id ? " is-running" : ""}`}
                style={{ textAlign: "left", cursor: "pointer" }}
                onClick={() => setSelectedNodeId(node.id)}
              >
                <span className="eyebrow">{node.layer}</span>
                <strong>{node.title}</strong>
                <div className="highlight-tags">
                  {node.tech.map((t) => (
                    <span className="highlight-tag" key={t}>
                      {t}
                    </span>
                  ))}
                </div>
              </button>
            ))}
          </div>
        </div>

        <div className="focus-telemetry-card">
          <div className="focus-telemetry-text">
            <strong>
              {activeNode.layer} — {activeNode.title}
            </strong>
            <span>{activeNode.detail}</span>
          </div>
        </div>

        {spec.kind === "ai-sim" && <AiPipelineSim />}
        {spec.kind === "ble-sim" && <BleBeaconSim />}
        {spec.kind === "pid-sim" && <PidSteeringSim />}
        {spec.kind === "vrcookiez-sim" && <VrcookiezFlowSim />}
        {spec.kind === "credify-sim" && <CredifyVerifySim />}
        {spec.kind === "disaster-sim" && <DisasterDrillSim />}
      </div>
    </div>
  );
}
