import { useState } from "react";
import { ShieldAlert, ShieldCheck } from "lucide-react";

type TestArtifact = {
  id: string;
  label: string;
  channel: string;
  shaPreview: string;
  verdict: "VERIFIED" | "FLAGGED_FRAUD";
  sqlRow: string;
  androidNotice: string;
};

const sampleArtifacts: TestArtifact[] = [
  {
    id: "transcript",
    label: "Signed Degree Certificate",
    channel: "Web Document Scan",
    shaPreview: "9f82c1e4...a04b",
    verdict: "VERIFIED",
    sqlRow:
      "INSERT INTO verification_checks (doc_id, status, confidence) VALUES ('DOC-402', 'PASS', 0.99);",
    androidNotice: "Companion Client: Document signature matches issuer registry.",
  },
  {
    id: "tampered",
    label: "Altered Invoice PDF",
    channel: "Web Fraud Report",
    shaPreview: "MISMATCH (0x00fa)",
    verdict: "FLAGGED_FRAUD",
    sqlRow:
      "INSERT INTO fraud_reports (entity_id, reason, severity) VALUES ('ENT-91', 'HASH_MISMATCH', 'HIGH');",
    androidNotice: "Android Guard: Blocked suspicious issuer & logged fraud report.",
  },
  {
    id: "smishing",
    label: "Suspicious OTP Link SMS",
    channel: "Kotlin Mobile Alert",
    shaPreview: "URL_SPOOF_MATCH",
    verdict: "FLAGGED_FRAUD",
    sqlRow:
      "INSERT INTO fraud_reports (entity_id, reason, severity) VALUES ('SMS-77', 'PHISHING_DOMAIN', 'CRITICAL');",
    androidNotice: "Android Alert Fired: Potential phishing communication detected!",
  },
];

/**
 * Interactive simulator for Credify's document-verification & MySQL 3NF fraud ledger.
 */
export function CredifyVerifySim() {
  const [selectedId, setSelectedId] = useState(sampleArtifacts[0].id);
  const [auditedId, setAuditedId] = useState<string | null>(null);

  const current =
    sampleArtifacts.find((a) => a.id === selectedId) ?? sampleArtifacts[0];
  const activeAudit =
    sampleArtifacts.find((a) => a.id === auditedId) ?? null;

  return (
    <div className="sim-stage">
      <div className="sim-controls-row">
        {sampleArtifacts.map((item) => (
          <button
            key={item.id}
            type="button"
            className="domain-pill"
            aria-pressed={selectedId === item.id}
            onClick={() => setSelectedId(item.id)}
          >
            <span>{item.label}</span>
          </button>
        ))}

        <button
          type="button"
          className="button primary"
          onClick={() => setAuditedId(current.id)}
        >
          Run 3NF Audit
        </button>
      </div>

      <div className="sim-pipeline-nodes">
        <div className="sim-node">
          <span className="eyebrow">INGEST CHANNEL</span>
          <strong>{current.channel}</strong>
          <span className="font-mono-tech muted" style={{ fontSize: "0.75rem" }}>
            Digest: {current.shaPreview}
          </span>
        </div>

        <div
          className={`sim-node${
            activeAudit
              ? activeAudit.verdict === "VERIFIED"
                ? " is-done"
                : " is-fallback"
              : ""
          }`}
        >
          <span className="eyebrow">VERDICT</span>
          <strong>
            {activeAudit ? (
              activeAudit.verdict === "VERIFIED" ? (
                <>
                  <ShieldCheck size={14} style={{ display: "inline", verticalAlign: "-2px" }} aria-hidden="true" />{" "}
                  VERIFIED
                </>
              ) : (
                <>
                  <ShieldAlert size={14} style={{ display: "inline", verticalAlign: "-2px" }} aria-hidden="true" />{" "}
                  FLAGGED FRAUD
                </>
              )
            ) : (
              "Pending check..."
            )}
          </strong>
          <span className="font-mono-tech muted" style={{ fontSize: "0.74rem" }}>
            {activeAudit ? activeAudit.androidNotice : "Click Run 3NF Audit"}
          </span>
        </div>
      </div>

      {activeAudit && (
        <div className="oled-preview" style={{ fontSize: "0.73rem" }}>
          <div>MYSQL 3NF TRANSACTION COMMITTED:</div>
          <div>{activeAudit.sqlRow}</div>
        </div>
      )}
    </div>
  );
}
