import { useMemo, useState } from "react";

/**
 * Interactive closed-loop PID controller response simulator for the
 * 8-channel IR line-follower vehicle.
 */
export function PidSteeringSim() {
  const [kp, setKp] = useState(1.2);
  const [ki, setKi] = useState(0.08);
  const [kd, setKd] = useState(0.42);

  const trajectory = useMemo(() => {
    const points: number[] = [];
    let pos = -32; // initial lateral line offset in mm
    let velocity = 0;
    let integral = 0;
    let prevErr = 0;
    const dt = 0.08;

    for (let i = 0; i < 80; i++) {
      const error = 0 - pos;
      integral = Math.max(-40, Math.min(40, integral + error * dt));
      const derivative = (error - prevErr) / dt;
      const control = kp * error + ki * integral + kd * derivative;
      // Physical chassis inertia + damping
      velocity = velocity * 0.86 + control * dt * 0.45;
      pos += velocity;
      prevErr = error;
      points.push(Math.max(-45, Math.min(45, pos)));
    }
    return points;
  }, [kp, ki, kd]);

  const finalError = Math.abs(trajectory[trajectory.length - 1] ?? 0);
  const maxOvershoot = Math.max(...trajectory);
  const dampingLabel =
    finalError > 4
      ? "Oscillatory / Unstable — increase Kd or reduce Kp"
      : maxOvershoot > 10
        ? "Underdamped — slight overshoot before settling"
        : "Well-Damped — locks smoothly onto center IR track";

  const svgPath = trajectory
    .map((err, idx) => {
      const x = 14 + (idx / (trajectory.length - 1)) * 532;
      const y = 75 - err * 1.25;
      return `${idx === 0 ? "M" : "L"}${x.toFixed(1)} ${y.toFixed(1)}`;
    })
    .join(" ");

  return (
    <div className="sim-stage">
      <div className="sim-controls-row">
        <label className="font-mono-tech" style={{ fontSize: "0.78rem" }}>
          Kp (Proportional): <strong>{kp.toFixed(2)}</strong>
          <input
            type="range"
            min={0.2}
            max={3.0}
            step={0.05}
            value={kp}
            onChange={(e) => setKp(Number(e.target.value))}
            style={{ display: "block", width: "155px" }}
          />
        </label>

        <label className="font-mono-tech" style={{ fontSize: "0.78rem" }}>
          Ki (Integral): <strong>{ki.toFixed(2)}</strong>
          <input
            type="range"
            min={0}
            max={0.5}
            step={0.02}
            value={ki}
            onChange={(e) => setKi(Number(e.target.value))}
            style={{ display: "block", width: "155px" }}
          />
        </label>

        <label className="font-mono-tech" style={{ fontSize: "0.78rem" }}>
          Kd (Derivative): <strong>{kd.toFixed(2)}</strong>
          <input
            type="range"
            min={0}
            max={1.2}
            step={0.02}
            value={kd}
            onChange={(e) => setKd(Number(e.target.value))}
            style={{ display: "block", width: "155px" }}
          />
        </label>
      </div>

      <svg
        viewBox="0 0 560 150"
        className="sim-canvas"
        role="img"
        aria-label="PID lateral tracking error response curve"
      >
        <line
          x1="14"
          y1="75"
          x2="546"
          y2="75"
          stroke="var(--muted)"
          strokeDasharray="5 4"
          strokeWidth="1"
        />
        <text
          x="18"
          y="22"
          fill="var(--muted)"
          fontSize="10"
          fontFamily="var(--font-mono)"
        >
          SETPOINT = 0mm (CENTER LINE)
        </text>
        <path
          d={svgPath}
          fill="none"
          stroke="var(--accent-text)"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
      </svg>

      <div className="focus-telemetry-card">
        <div className="focus-telemetry-text">
          <strong>RESPONSE: {dampingLabel}</strong>
          <span>
            Peak overshoot: {maxOvershoot.toFixed(1)} mm · Steady-state error:{" "}
            {finalError.toFixed(1)} mm
          </span>
        </div>
      </div>
    </div>
  );
}
