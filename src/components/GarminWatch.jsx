import { useState, useEffect } from "react";

function getCETTime() {
  return new Date().toLocaleTimeString("en-GB", {
    timeZone: "Europe/Berlin",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
  });
}

function getCETDate() {
  return new Date().toLocaleDateString("en-GB", {
    timeZone: "Europe/Berlin",
    weekday: "short",
    day: "2-digit",
    month: "short",
  });
}

function getCETOffset() {
  const now = new Date();
  const cet = new Date(now.toLocaleString("en-US", { timeZone: "Europe/Berlin" }));
  const utc = new Date(now.toLocaleString("en-US", { timeZone: "UTC" }));
  const diff = (cet - utc) / 3600000;
  return diff === 1 ? "CET (UTC+1)" : "CEST (UTC+2)";
}

export default function GarminWatch() {
  const [time, setTime] = useState(getCETTime());
  const [date, setDate] = useState(getCETDate());
  const [zone, setZone] = useState(getCETOffset());

  useEffect(() => {
    const id = setInterval(() => {
      setTime(getCETTime());
      setDate(getCETDate());
      setZone(getCETOffset());
    }, 1000);
    return () => clearInterval(id);
  }, []);

  const [hours, minutes, seconds] = time.split(":");

  return (
    <div className="flex flex-col items-center select-none" title="CET / Central European Time">
      {/* Watch body */}
      <div
        style={{
          background: "linear-gradient(145deg, #2a2a2a, #1a1a1a)",
          borderRadius: "28px",
          padding: "6px",
          boxShadow: "0 8px 32px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.08)",
          width: "110px",
        }}
      >
        {/* Bezel */}
        <div
          style={{
            background: "linear-gradient(145deg, #383838, #222)",
            borderRadius: "22px",
            padding: "3px",
            boxShadow: "inset 0 2px 4px rgba(0,0,0,0.6)",
          }}
        >
          {/* Screen */}
          <div
            style={{
              background: "#0a0a0f",
              borderRadius: "18px",
              padding: "10px 8px 12px",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: "3px",
              minHeight: "120px",
              justifyContent: "center",
              boxShadow: "inset 0 0 20px rgba(0,0,0,0.8)",
              position: "relative",
              overflow: "hidden",
            }}
          >
            {/* Screen glow overlay */}
            <div
              style={{
                position: "absolute",
                inset: 0,
                background: "radial-gradient(ellipse at 50% 30%, rgba(50,200,100,0.04) 0%, transparent 70%)",
                pointerEvents: "none",
              }}
            />

            {/* Garmin logo */}
            <div style={{ color: "#4a9d6f", fontSize: "7px", letterSpacing: "2px", fontFamily: "monospace", fontWeight: "700", opacity: 0.8 }}>
              GARMIN
            </div>

            {/* Time */}
            <div style={{ display: "flex", alignItems: "baseline", gap: "1px" }}>
              <span
                style={{
                  color: "#e8ffe8",
                  fontSize: "28px",
                  fontFamily: "'Courier New', monospace",
                  fontWeight: "700",
                  letterSpacing: "2px",
                  lineHeight: 1,
                  textShadow: "0 0 12px rgba(100,255,150,0.4)",
                }}
              >
                {hours}:{minutes}
              </span>
            </div>

            {/* Seconds */}
            <div
              style={{
                color: "#4a9d6f",
                fontSize: "11px",
                fontFamily: "'Courier New', monospace",
                fontWeight: "600",
                letterSpacing: "1px",
              }}
            >
              :{seconds}
            </div>

            {/* Date */}
            <div
              style={{
                color: "#6ab88a",
                fontSize: "9px",
                fontFamily: "'Courier New', monospace",
                letterSpacing: "1px",
                marginTop: "2px",
              }}
            >
              {date.toUpperCase()}
            </div>

            {/* Timezone */}
            <div
              style={{
                color: "#3d7a55",
                fontSize: "7px",
                fontFamily: "monospace",
                letterSpacing: "0.5px",
                marginTop: "1px",
              }}
            >
              {zone}
            </div>

            {/* Heart rate decoration */}
            <div style={{ display: "flex", alignItems: "center", gap: "3px", marginTop: "4px" }}>
              <span style={{ color: "#c0392b", fontSize: "8px" }}>♥</span>
              <span style={{ color: "#4a9d6f", fontSize: "7px", fontFamily: "monospace" }}>-- bpm</span>
            </div>
          </div>
        </div>
      </div>

      {/* Watch strap top */}
      <div style={{ width: "44px", height: "10px", background: "linear-gradient(to bottom, #1c1c1c, #2a2a2a)", borderRadius: "0 0 4px 4px", marginTop: "-2px", zIndex: -1 }} />
    </div>
  );
}
