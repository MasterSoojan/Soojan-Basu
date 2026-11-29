import { useEffect, useRef, useState } from "react";
import { AlertTriangle } from "lucide-react";

/**
 * Interactive ESP32-C3 BLE GATT biometric & environmental telemetry simulator
 * with live PPG waveform canvas, SSD1306 OLED mirror, and physical SOS trigger.
 */
export function BleBeaconSim() {
  const [bpm, setBpm] = useState(74);
  const [aqi, setAqi] = useState(58);
  const [sosActive, setSosActive] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const hazard = sosActive || bpm > 125 || bpm < 48 || aqi > 175;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let raf = 0;
    let phase = 0;

    function draw() {
      if (!canvas || !ctx) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      const w = Math.max(200, rect.width);
      const h = Math.max(100, rect.height);
      if (canvas.width !== Math.floor(w * dpr)) {
        canvas.width = Math.floor(w * dpr);
        canvas.height = Math.floor(h * dpr);
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);

      const isLight = document.documentElement.dataset.theme === "light";
      ctx.strokeStyle = isLight ? "rgba(15,23,42,0.08)" : "rgba(148,163,184,0.1)";
      ctx.lineWidth = 1;
      for (let y = 25; y < h; y += 30) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(w, y);
        ctx.stroke();
      }

      const strokeColor = hazard
        ? isLight
          ? "#be123c"
          : "#fb7185"
        : isLight
          ? "#0c627a"
          : "#22d3ee";

      ctx.strokeStyle = strokeColor;
      ctx.lineWidth = 2.2;
      ctx.beginPath();

      const cycles = (bpm / 60) * 2.2;
      for (let x = 0; x <= w; x += 2) {
        const t = ((x / w) * cycles + phase) % 1;
        // ECG/PPG inspired pulse peak
        let amp = 0;
        if (t > 0.16 && t < 0.22) amp = -0.18;
        else if (t >= 0.22 && t < 0.28) amp = 0.85;
        else if (t >= 0.28 && t < 0.34) amp = -0.35;
        else if (t >= 0.42 && t < 0.56) amp = 0.24 * Math.sin(((t - 0.42) / 0.14) * Math.PI);
        const y = h * 0.58 - amp * (h * 0.38);
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();

      if (!motionQuery.matches) {
        phase = (phase + 0.008) % 1;
        raf = window.requestAnimationFrame(draw);
      }
    }

    draw();
    return () => window.cancelAnimationFrame(raf);
  }, [bpm, hazard]);

  return (
    <div className="sim-stage">
      <div className="sim-controls-row">
        <label className="font-mono-tech" style={{ fontSize: "0.78rem" }}>
          Heart Rate (MAX30102): <strong>{bpm} BPM</strong>
          <input
            type="range"
            min={42}
            max={160}
            value={bpm}
            onChange={(e) => setBpm(Number(e.target.value))}
            style={{ display: "block", width: "180px" }}
          />
        </label>

        <label className="font-mono-tech" style={{ fontSize: "0.78rem" }}>
          Air Quality (BME680): <strong>{aqi} AQI</strong>
          <input
            type="range"
            min={15}
            max={300}
            value={aqi}
            onChange={(e) => setAqi(Number(e.target.value))}
            style={{ display: "block", width: "180px" }}
          />
        </label>

        <button
          type="button"
          className="button signal"
          onClick={() => setSosActive(!sosActive)}
        >
          <AlertTriangle size={14} aria-hidden="true" />
          <span>{sosActive ? "Clear Physical SOS" : "Trigger Physical SOS"}</span>
        </button>
      </div>

      <canvas
        ref={canvasRef}
        className="sim-canvas"
        aria-label="Simulated MAX30102 heart-rate pulse waveform"
      />

      <div className={`oled-preview${hazard ? " is-sos" : ""}`}>
        <div>SSD1306 128×64 OLED // GATT CHAR 0x2A37</div>
        <div>
          HR: {bpm} BPM | IAQ: {aqi} ({aqi > 175 ? "HAZARD" : aqi > 100 ? "MODERATE" : "CLEAN"}) | SOS:{" "}
          {sosActive ? "ACTIVE [1]" : "IDLE [0]"}
        </div>
        <div>
          ANDROID FG SERVICE:{" "}
          {hazard
            ? "ALERT DISPATCHED — THRESHOLD BREACHED"
            : "NOMINAL TELEMETRY STREAMING"}
        </div>
      </div>
    </div>
  );
}
