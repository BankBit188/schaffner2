import React, { useState,useEffect } from "react";
import NavBar from "./narbar";
import toolImage from "../image/tool.png";

const BUILDINGS = ["Building A", "Building B"];
const FLOORS = ["Floor 1st", "Floor 2nd"];
const DEVICES = ["Air conditioner", "Fan Filter Unit"];

const AC_LIST = [
  { id: "Daikin CX01", mode: "Fan", status: "ON", temp: 25, building: "Building A", floor: "Floor 1st", type: "Air conditioner" },
  { id: "Daikin CX02", mode: "Fan", status: "ON", temp: 24, building: "Building A", floor: "Floor 2nd", type: "Air conditioner" },
  { id: "Daikin CX03", mode: "Fan", status: "OFF", temp: 26, building: "Building B", floor: "Floor 1st", type: "Fan Filter Unit" },
  { id: "Daikin CX04", mode: "Fan", status: "ON", temp: 23, building: "Building B", floor: "Floor 2nd", type: "Air conditioner" },
];

const MODE_OPTIONS = [
  { key: "Fan", icon: "🌀" },
  { key: "Cool", icon: "❄" },
  { key: "Dry", icon: "♨" },
];

const DAYS = ["MON", "TUE", "WED", "THU", "FRI", "SAT", "SUN"];
const TODAY_INDEX = 2; // WED

const TIMER_DATA = {
  MON: [{ start: "08:00", end: "18:00", mode: "cool", temp: 24 }],
  TUE: [{ start: "16:00", end: "18:00", mode: "auto", temp: 25 }],
  WED: [{ start: "07:30", end: "19:00", mode: "cool", temp: 22 }],
  THU: [{ start: "10:00", end: "15:00", mode: "cool", temp: 24 }],
  FRI: [{ start: "08:00", end: "20:00", mode: "cool", temp: 23 }],
  SAT: [],
  SUN: [{ start: "10:00", end: "22:00", mode: "heat", temp: 28 }],
};

const HOURS = [
  "00:00", "01:00", "02:00", "03:00", "04:00", "05:00", 
  "06:00", "07:00", "08:00", "09:00", "10:00", "11:00", 
  "12:00", "13:00", "14:00", "15:00", "16:00", "17:00", 
  "18:00", "19:00", "20:00", "21:00", "22:00", "23:00"
];

/* ── Add Timer Modal ──────────────────────────────────────────── */
const AddTimerModal = ({ device, onClose,initialDay }) => {
  const [isOn, setIsOn] = useState(device.status === "ON");
  const [mode, setMode] = useState(device.mode || "Fan");
  const [temp, setTemp] = useState(device.temp || 25);

  //แถบเวลาขึ้นลง
  const [startH, setStartH] = useState(7);
  const [startM, setStartM] = useState(30);
  const [endH, setEndH] = useState(18);
  const [endM, setEndM] = useState(0);
  // ฟังก์ชันช่วยเติมเลข 0 ข้างหน้าถ้าเป็นเลขหลักเดียว (เช่น 7 -> "07")
  const formatTime = (num) => String(num).padStart(2, '0');
  // ไอคอนลูกศร ขึ้น-ลง (SVG)
  const UpArrow = (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="18 15 12 9 6 15"></polyline>
    </svg>
  );
  const DownArrow = (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="6 9 12 15 18 9"></polyline>
    </svg>
  );

  const [selectedDays, setSelectedDays] = useState([initialDay]);
  
  const daysList = ["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"];

  const toggleDay = (day) => {
    if (selectedDays.includes(day)) {
      setSelectedDays(selectedDays.filter(d => d !== day));
    } else {
      setSelectedDays([...selectedDays, day]);
    }
  };

  return (
    <div style={{
      position: "fixed", top: 0, left: 0, right: 0, bottom: 0,
      background: "rgba(13, 31, 76, 0.4)", zIndex: 100,
      display: "flex", alignItems: "center", justifyContent: "center",
      backdropFilter: "blur(2px)"
    }}>
      <div style={{
        background: "#fff", width: 540, borderRadius: 16,
        boxShadow: "0 20px 40px rgba(0,0,0,0.15)",
        overflow: "hidden", animation: "modalIn 0.2s ease",
        display: "flex", flexDirection: "column", maxHeight: "90vh"
      }}>
        <style>{`@keyframes modalIn { from { opacity:0; transform:scale(0.95); } to { opacity:1; transform:scale(1); } }`}</style>
        
        {/* Header */}
        <div style={{ padding: "16px 24px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <h3 style={{ margin: 0, fontSize: 18, color: "#0d1f4c", fontWeight: 800 }}>Setting Device</h3>
          <button onClick={onClose} style={{ background: "none", border: "none", fontSize: 20, color: "#99a", cursor: "pointer", padding: 0 }}>✕</button>
        </div>

        {/* Scrollable Content */}
        <div style={{ padding: "0 24px 20px", overflowY: "auto", display: "flex", flexDirection: "column", alignItems: "center" }}>
          
          {/* Device Info */}
          <div style={{ display: "flex", alignItems: "center", gap: 16, width: "100%", marginBottom: 16 }}>
            <div style={{ width: 56, height: 40, background: "#dde3ef", borderRadius: 6, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
              <img
                      src={toolImage}
                      alt="logo"
                      style={{
                        height: 45,
                        width: 45,
                        objectFit: "cover",
                        borderRadius: 4,
                        padding: 2,
                      }}  
                      ></img>
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ fontWeight: 800, fontSize: 16, color: "#0d1f4c", display: "flex", alignItems: "center", gap: 8 }}>
                {device.id} <span style={{ width: 8, height: 8, borderRadius: "50%", background: isOn ? "#22c55e" : "#ef4444" }} />
                <span style={{fontSize: 10, fontWeight: 700, color: isOn ? "#22c55e" : "#ef4444"}}>{isOn ? "ON" : "OFF"}</span>
              </div>
              <div style={{ fontSize: 12, color: "#667", marginTop: 2 }}>⚙ Mode: {mode}</div>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <Toggle value={isOn} onChange={setIsOn} />
            </div>
          </div>

          {/* Mode Selector */}
          <div style={{ display: "flex", background: "#f0f3f8", borderRadius: 10, padding: 4, gap: 4, alignSelf: "flex-start", marginBottom: 0 }}>
            {MODE_OPTIONS.map(({ key, icon }) => (
              <button key={key} onClick={() => setMode(key)}
                style={{
                  width: 50, height: 44, borderRadius: 8, border: "none",
                  background: mode === key ? "#1a3a6b" : "transparent",
                  color: mode === key ? "#fff" : "#667",
                  fontSize: 18, cursor: "pointer", transition: "all 0.15s",
                }}
              >{icon}</button>
            ))}
          </div>

          {/* Temp Dial & Controls */}
          <TempDial temp={temp} />
          <div style={{ display: "flex", justifyContent: "center", gap: 24, padding: "12px 0 20px" }}>
            {[{ sym: "-", fn: () => setTemp((t) => Math.max(18, t - 1)) },
              { sym: "+", fn: () => setTemp((t) => Math.min(30, t + 1)) }].map(({ sym, fn }) => (
              <button key={sym} onClick={fn}
                style={{
                  width: 50, height: 50, borderRadius: "50%",
                  background: "linear-gradient(145deg, #e6eaf2, #d0d7e8)",
                  boxShadow: "4px 4px 10px rgba(0,0,0,0.1), -3px -3px 8px #fff",
                  border: "none", fontSize: 24, fontWeight: 700, color: "#445", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center",
                }}
              >{sym}</button>
            ))}
          </div>

          {/* Time Setting */}
          <div style={{ width: "100%", borderTop: "1px solid #edf0f7", paddingTop: 16 }}>
            <h4 style={{ margin: "0 0 16px", color: "#667", fontSize: 15, fontWeight: 700 }}>Time Seting</h4>
            
            {/* Days Selection */}
            <div style={{ display: "flex", gap: 8, alignItems: "center", justifyContent: "center", marginBottom: 24 }}>
              {daysList.map(day => {
                const isSel = selectedDays.includes(day);
                return (
                  <button key={day} onClick={() => toggleDay(day)}
                    style={{
                      width: 42, height: 42, borderRadius: "50%", border: "none",
                      background: isSel ? "#2a4a9c" : "#f0f3f8", color: isSel ? "#fff" : "#667",
                      fontSize: 12, fontWeight: 700, cursor: "pointer", transition: "all 0.15s"
                    }}
                  >{day}</button>
                );
              })}
              
            </div>
            {/* Start / End Time Inputs */}
            <div style={{ display: "flex", flexDirection: "column", gap: 16, alignItems: "center", width: "100%" }}>
  {/* Start Time */}
  <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
    <span style={{ fontWeight: 800, color: "#0d1f4c", width: 85, fontSize: 16 }}>Start Time</span>
    <span style={{ fontSize: 18 }}>🕐</span>
    <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
      
      {/* Start Hour */}
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", border: "1.5px solid #dce3ef", borderRadius: 8, padding: "4px 8px", width: 60 }}>
        <div style={{ cursor: "pointer", color: "#8a97ab", height: 16 }} onClick={() => setStartH(prev => prev === 23 ? 0 : prev + 1)}>{UpArrow}</div>
        <input 
          type="text" 
          inputMode="numeric"
          value={formatTime(startH)}
          onChange={(e) => {
            let val = e.target.value.replace(/\D/g, ""); // ลบตัวอักษรที่ไม่ใช่ตัวเลข
            if (val.length > 2) val = val.slice(-2);     // เอาแค่ 2 หลักสุดท้าย
            let num = parseInt(val, 10);
            if (isNaN(num)) num = 0;                     // ถ้าว่างให้เป็น 0
            if (num > 23) num = 23;                      // ชั่วโมงห้ามเกิน 23
            setStartH(num);
          }}
          style={{ width: "100%", fontSize: 18, fontWeight: 700, color: "#0d1f4c", textAlign: "center", margin: "2px 0", border: "none", outline: "none", background: "transparent", padding: 0 }} 
        />
        <div style={{ cursor: "pointer", color: "#8a97ab", height: 16 }} onClick={() => setStartH(prev => prev === 0 ? 23 : prev - 1)}>{DownArrow}</div>
      </div>
      
      <span style={{ fontWeight: 800, fontSize: 18 }}>:</span>
      
      {/* Start Minute */}
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", border: "1.5px solid #dce3ef", borderRadius: 8, padding: "4px 8px", width: 60 }}>
        <div style={{ cursor: "pointer", color: "#8a97ab", height: 16 }} onClick={() => setStartM(prev => prev === 59 ? 0 : prev + 1)}>{UpArrow}</div>
        <input 
          type="text" 
          inputMode="numeric"
          value={formatTime(startM)} 
          onChange={(e) => {
            let val = e.target.value.replace(/\D/g, "");
            if (val.length > 2) val = val.slice(-2);
            let num = parseInt(val, 10);
            if (isNaN(num)) num = 0;
            if (num > 59) num = 59;                      // นาทีห้ามเกิน 59
            setStartM(num);
          }}
          style={{ width: "100%", fontSize: 18, fontWeight: 700, color: "#0d1f4c", textAlign: "center", margin: "2px 0", border: "none", outline: "none", background: "transparent", padding: 0 }} 
        />
        <div style={{ cursor: "pointer", color: "#8a97ab", height: 16 }} onClick={() => setStartM(prev => prev === 0 ? 59 : prev - 1)}>{DownArrow}</div>
      </div>
      
    </div>
  </div>

  {/* End Time */}
  <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
    <span style={{ fontWeight: 800, color: "#0d1f4c", width: 85, fontSize: 16 }}>End Time</span>
    <span style={{ fontSize: 18 }}>🕐</span>
    <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
      
      {/* End Hour */}
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", border: "1.5px solid #dce3ef", borderRadius: 8, padding: "4px 8px", width: 60 }}>
        <div style={{ cursor: "pointer", color: "#8a97ab", height: 16 }} onClick={() => setEndH(prev => prev === 23 ? 0 : prev + 1)}>{UpArrow}</div>
        <input 
          type="text" 
          inputMode="numeric"
          value={formatTime(endH)} 
          onChange={(e) => {
            let val = e.target.value.replace(/\D/g, "");
            if (val.length > 2) val = val.slice(-2);
            let num = parseInt(val, 10);
            if (isNaN(num)) num = 0;
            if (num > 23) num = 23;
            setEndH(num);
          }}
          style={{ width: "100%", fontSize: 18, fontWeight: 700, color: "#0d1f4c", textAlign: "center", margin: "2px 0", border: "none", outline: "none", background: "transparent", padding: 0 }} 
        />
        <div style={{ cursor: "pointer", color: "#8a97ab", height: 16 }} onClick={() => setEndH(prev => prev === 0 ? 23 : prev - 1)}>{DownArrow}</div>
      </div>
      
      <span style={{ fontWeight: 800, fontSize: 18 }}>:</span>
      
      {/* End Minute */}
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", border: "1.5px solid #dce3ef", borderRadius: 8, padding: "4px 8px", width: 60 }}>
        <div style={{ cursor: "pointer", color: "#8a97ab", height: 16 }} onClick={() => setEndM(prev => prev === 59 ? 0 : prev + 1)}>{UpArrow}</div>
        <input 
          type="text" 
          inputMode="numeric"
          value={formatTime(endM)} 
          onChange={(e) => {
            let val = e.target.value.replace(/\D/g, "");
            if (val.length > 2) val = val.slice(-2);
            let num = parseInt(val, 10);
            if (isNaN(num)) num = 0;
            if (num > 59) num = 59;
            setEndM(num);
          }}
          style={{ width: "100%", fontSize: 18, fontWeight: 700, color: "#0d1f4c", textAlign: "center", margin: "2px 0", border: "none", outline: "none", background: "transparent", padding: 0 }} 
        />
        <div style={{ cursor: "pointer", color: "#8a97ab", height: 16 }} onClick={() => setEndM(prev => prev === 0 ? 59 : prev - 1)}>{DownArrow}</div>
      </div>
      
    </div>
  </div>
</div>

          </div>
        </div>
        {/* Footer Actions */}
        <div style={{ padding: "16px 24px", display: "flex", justifyContent: "flex-end", gap: 12 }}>
          <button onClick={onClose} style={{ padding: "10px 24px", background: "#dce3ef", color: "#445", border: "none", borderRadius: 6, fontWeight: 700, cursor: "pointer", fontSize: 14 }}>Cancel</button>
          <button onClick={onClose} style={{ padding: "10px 32px", background: "#0d2147", color: "#fff", border: "none", borderRadius: 6, fontWeight: 700, cursor: "pointer", fontSize: 14 }}>Save</button>
        </div>
      </div>
    </div>
  );
};

/* ── Selection column ─────────────────────────────────────────── */
const SelectionColumn = ({ title, items, selected, onToggle, onClear }) => {
  const count = selected.length;
  return (
    <div style={{ flex: 1, minWidth: 150, maxWidth: 220 }}>
      <div style={{ fontSize: 11, fontWeight: 700, color: "#1a3a6b", letterSpacing: "0.08em", marginBottom: 8, textTransform: "uppercase" }}>
        {title}
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 5 }}>
        {items.map((item) => {
          const isSel = selected.includes(item);
          return (
            <div key={item} onClick={() => onToggle(item)}
              style={{
                padding: "8px 14px", borderRadius: 5, cursor: "pointer",
                background: isSel ? "#1a3a6b" : "#f0f3f8",
                color: isSel ? "#fff" : "#334",
                fontSize: 13, fontWeight: isSel ? 600 : 400,
                border: "1.5px solid", borderColor: isSel ? "#1a3a6b" : "#dce3ef",
                transition: "all 0.15s", userSelect: "none",
              }}
            >{item}</div>
          );
        })}
      </div>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginTop: 10 }}>
        <span style={{ fontSize: 12, color: "#556" }}>เลือกแล้ว {count} อัน</span>
        <button onClick={onClear}
          style={{
            padding: "4px 14px",
            background: count > 0 ? "#8a96aa" : "#d0d7e6",
            color: "#fff", border: "none", borderRadius: 4,
            fontSize: 12, cursor: count > 0 ? "pointer" : "default",
            fontWeight: 600, transition: "background 0.2s",
          }}
        >Clear</button>
      </div>
    </div>
  );
};

/* ── AC card in list ──────────────────────────────────────────── */
const AcCard = ({ device, isActive, onClick }) => {
  const isOn = device.status === "ON";
  return (
    <div onClick={onClick}
      style={{
        display: "flex", alignItems: "center", gap: 12,
        padding: "14px 16px",
        borderBottom: "1px solid #edf0f7",
        background: isActive ? "#eef3fb" : "#fff",
        borderLeft: isActive ? "4px solid #1a3a6b" : "4px solid transparent",
        cursor: "pointer",
        transition: "background 0.15s",
      }}
    >
      <div style={{ width: 44, height: 32, background: "#dde3ef", borderRadius: 4, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
        <img
                      src={toolImage}
                      alt="logo"
                      style={{
                        height: 45,
                        width: 45,
                        objectFit: "cover",
                        borderRadius: 4,
                        padding: 2,
                      }}  
                      ></img>
      </div>
      <div style={{ flex: 1 }}>
        <div style={{ fontWeight: 700, fontSize: 16, color: "#1a3a6b" }}>{device.id}</div>
        <div style={{ fontSize: 14, color: "#778", marginTop: 2 }}>❄ {device.mode} Mode</div>
      </div>
      <div style={{ padding: "4px 12px", borderRadius: 20, fontSize: 12, fontWeight: 700, background: isOn ? "#22c55e" : "#ef4444", color: "#fff" }}>
        {isOn ? "• ON" : "• OFF"}
      </div>
    </div>
  );
};

/* ── Toggle switch ────────────────────────────────────────────── */
const Toggle = ({ value, onChange }) => (
  <div onClick={() => onChange(!value)}
    style={{
      width: 52, height: 28, borderRadius: 14,
      background: value ? "#22c55e" : "#ef4444",
      cursor: "pointer", position: "relative",
      transition: "background 0.25s", flexShrink: 0,
    }}
  >
    <div style={{
      position: "absolute", top: 4,
      left: value ? 28 : 4,
      width: 20, height: 20, borderRadius: "50%",
      background: "#fff",
      boxShadow: "0 1px 3px rgba(0,0,0,0.25)",
      transition: "left 0.25s",
    }} />
    <span style={{
      position: "absolute", top: "50%", transform: "translateY(-50%)",
      left: value ? 8 : "auto", right: value ? "auto" : 8,
      fontSize: 8, fontWeight: 800, color: "#fff",
    }}>{value ? "ON" : "OFF"}</span>
  </div>
);

/* ── Temperature dial ─────────────────────────────────────────── */
const TempDial = ({ temp }) => {
  const MIN = 18, MAX = 30;
  const pct = (temp - MIN) / (MAX - MIN);
  const START_DEG = 210;
  const SWEEP = 240;
  const angleDeg = START_DEG - pct * SWEEP;
  const toRad = (d) => (d * Math.PI) / 180;
  const cx = 100, cy = 100, r = 78;
  const dotX = cx + r * Math.cos(toRad(angleDeg));
  const dotY = cy - r * Math.sin(toRad(angleDeg));

  const arcPath = (startDeg, endDeg, radius) => {
    const s = toRad(startDeg);
    const e = toRad(endDeg);
    const x1 = cx + radius * Math.cos(s);
    const y1 = cy - radius * Math.sin(s);
    const x2 = cx + radius * Math.cos(e);
    const y2 = cy - radius * Math.sin(e);
    const large = Math.abs(startDeg - endDeg) > 180 ? 1 : 0;
    return `M ${x1} ${y1} A ${radius} ${radius} 0 ${large} 1 ${x2} ${y2}`;
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", margin: "0px 0 4px" }}>

      
      <svg width="240" height="240" viewBox="0 0 200 200">
        <defs>
          <radialGradient id="dialGrad" cx="40%" cy="35%" r="65%">
            <stop offset="0%" stopColor="#6b82c4" />
            <stop offset="100%" stopColor="#1a2e6b" />
          </radialGradient>
          <linearGradient id="trackGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#7b9de8" />
            <stop offset="100%" stopColor="#3b5fc4" />
          </linearGradient>
        </defs>
        
        <path d={arcPath(START_DEG, START_DEG - SWEEP, 78)} fill="none" stroke="#c8d4f0" strokeWidth="6" strokeLinecap="round" />
        <path d={arcPath(START_DEG, angleDeg, 78)} fill="none" stroke="url(#trackGrad)" strokeWidth="6" strokeLinecap="round" />
        
        <circle cx="100" cy="100" r="72" fill="url(#dialGrad)" />
        
        {/* ขีดๆ */}
        {[0, 1, 2, 3, 4].map((i) => (
          <rect 
            key={i} 
            x={80 + i * 9} 
            y={150 - (8 + i * 5)} 
            width="6" 
            height={3 + i * 5} 
            rx="2" 
            fill="rgba(255,255,255,0.7)" 
          />
        ))}
        
        <text x="100" y="106" textAnchor="middle" fontSize="33" fontWeight="800" fill="#fff">
          {temp.toFixed(0)}
        </text>
        <text x="124" y="90" textAnchor="start" fontSize="16" fontWeight="700" fill="#fff">°C</text>
        
        <circle cx={dotX} cy={dotY} r="6" fill="#6a9de8" stroke="#fff" strokeWidth="2" />
      </svg>
      <div style={{ display: "flex", justifyContent: "space-between", width: 210, marginTop: -40, zIndex: 2, position: "relative" }}>
        <span style={{ fontSize: 14, color: "#556", marginLeft: 8 }}>18 <sup>°C</sup></span>
        <span style={{ fontSize: 14, color: "#556", marginRight: 8 }}>30 <sup>°C</sup></span>
      </div>
    </div>
  );
};

/* ── Add File Timer Modal ──────────────────────────────────────── */
const AddFileTimerModal = ({ onClose }) => {
  return (
    <div style={{
      position: "fixed", top: 0, left: 0, right: 0, bottom: 0,
      background: "rgba(13, 31, 76, 0.4)", // สีพื้นหลังจางๆ
      display: "flex", alignItems: "center", justifyContent: "center",
      zIndex: 1000, padding: 24,
    }}>
      <div style={{
        background: "#fff",
        width: "100%", maxWidth: 800, // ขนาดความกว้างของ Modal
        borderRadius: 8,
        display: "flex", flexDirection: "column",
        boxShadow: "0 10px 30px rgba(0,0,0,0.1)",
        overflow: "hidden"
      }}>
        {/* Header */}
        <div style={{
          padding: "20px 24px",
          borderBottom: "1px solid #edf0f7",
          display: "flex", justifyContent: "space-between", alignItems: "center"
        }}>
          <h2 style={{ margin: 0, color: "#1a2e6b", fontSize: 24, fontWeight: 800 }}>Add File Timer</h2>
          <button onClick={onClose} style={{
            background: "transparent", border: "none", fontSize: 24,
            color: "#667", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center"
          }}>
            ×
          </button>
        </div>

        {/* Body (Dropzone) */}
        <div style={{ padding: "32px 24px 64px 24px" }}>
          <div style={{ fontSize: 13, fontWeight: 700, color: "#889", marginBottom: 12, letterSpacing: "0.5px" }}>
            ADD FILE
          </div>
          <div style={{
            border: "2px dashed #cbd5e1",
            borderRadius: 8,
            padding: "80px 24px",
            display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
            cursor: "pointer", background: "#fafbfc",
            transition: "background 0.2s"
          }}
          onMouseOver={(e) => e.currentTarget.style.background = "#f0f5ff"}
          onMouseOut={(e) => e.currentTarget.style.background = "#fafbfc"}
          >
            {/* Upload Icon */}
            <div style={{
              width: 48, height: 48, borderRadius: 8, background: "#e8efff",
              display: "flex", justifyContent: "center", alignItems: "center", marginBottom: 16
            }}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#1a2e6b" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
                <polyline points="14 2 14 8 20 8"></polyline>
                <line x1="12" y1="18" x2="12" y2="12"></line>
                <polyline points="9 15 12 12 15 15"></polyline>
              </svg>
            </div>
            
            <div style={{ color: "#1a2e6b", fontSize: 16, fontWeight: 700, marginBottom: 8 }}>
              Drag and drop or browse
            </div>
            <div style={{ color: "#889", fontSize: 13 }}>
              High resolution PNG or JPEG recommended
            </div>
          </div>
        </div>

        {/* Footer */}
        <div style={{
          padding: "16px 24px",
          background: "#f8fafd",
          borderTop: "1px solid #edf0f7",
          display: "flex", justifyContent: "flex-end", gap: 12
        }}>
          <button onClick={onClose} style={{
            padding: "10px 24px", borderRadius: 4, border: "1px solid #cbd5e1",
            background: "#fff", color: "#475569", fontWeight: 700, fontSize: 14, cursor: "pointer",
          }}>
            CANCEL
          </button>
          <button style={{
            padding: "10px 32px", borderRadius: 4, border: "none",
            background: "#1a2e6b", color: "#fff", fontWeight: 700, fontSize: 14, cursor: "pointer",
          }}>
            ADD
          </button>
        </div>
      </div>
    </div>
  );
};

/* ── Timer Schedule View ──────────────────────────────────────── */
const TimerSchedule = ({ device, onBack }) => {
  const ROW_HEIGHT = 60;
  const HOUR_START = 0;
  // สมมติว่ามีตัวแปร HOURS และ TODAY_INDEX อยู่ด้านบน
  
  const [showAddModal, setShowAddModal] = useState(false);
  const [showAddFileModal, setShowAddFileModal] = useState(false);
  const [selectedDayIndex, setSelectedDayIndex] = useState(TODAY_INDEX);

  return (
    <div style={{ flex: 1, display: "flex", flexDirection: "column", background: "#f8fafd", overflow: "hidden", position: "relative" }}>
      {/* Top bar */}
      <div style={{
        display: "flex", alignItems: "center", justifyContent: "space-between",
        padding: "14px 24px", background: "#fff", borderBottom: "1px solid #dce3ef",
        gap: 12, flexShrink: 0,
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{
            width: 32, height: 32, borderRadius: "50%",
            display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16, color: "#fff",
          }}>🕐</div>
          <span style={{ fontWeight: 800, fontSize: 17, color: "#0d1f4c" }}>
            Set up timer : {device.id}
          </span>
        </div>
        <div style={{ display: "flex", gap: 10 }}>
          <button onClick={onBack}
            style={{
              padding: "8px 16px", borderRadius: 6, border: "1.5px solid #dce3ef",
              background: "#fff", color: "#1a3a6b", fontWeight: 700, fontSize: 13, cursor: "pointer",
              display: "flex", alignItems: "center", gap: 6,
            }}>
            ← Back to Detail
          </button>
          
          <button 
            onClick={() => setShowAddModal(true)}
            style={{
              padding: "8px 16px", borderRadius: 6, border: "none",
              background: "#1a3a6b", color: "#fff", fontWeight: 700, fontSize: 13, cursor: "pointer",
              display: "flex", alignItems: "center", gap: 6,
            }}>
            + Add Timer
          </button>
          
          <button 
            onClick={() => setShowAddFileModal(true)}
            style={{
              padding: "8px 16px", borderRadius: 6, border: "none",
              background: "#0d1f4c", color: "#fff", fontWeight: 700, fontSize: 13, cursor: "pointer",
              display: "flex", alignItems: "center", gap: 6,
            }}>
            📄 Add File Timer
          </button>
        </div>
      </div>

      {/* Calendar grid */}
      <div style={{ flex: 1, overflowY: "auto", padding: "24px", marginBottom: "20px" }}> 
        <div style={{ 
          display: "grid", 
          gridTemplateColumns: "60px repeat(7, 1fr)", 
          gridTemplateRows: `auto repeat(${HOURS.length}, ${ROW_HEIGHT}px)`,
          minWidth: 700, 
          background: "#fff", 
          borderRadius: 12, 
          border: "1px solid #dce3ef",
          boxShadow: "0 6px 20px rgba(13, 31, 76, 0.04)", 
          overflow: "hidden" 
        }}>

          {/* Header row */}
          <div style={{ borderBottom: "1px solid #edf0f7" }} />
          {DAYS.map((day, i) => (
            <div 
              key={day}
              onClick={() => setSelectedDayIndex(i)} 
              style={{
                textAlign: "center", padding: "12px 4px 8px",
                fontWeight: 700, fontSize: 13,
                cursor: "pointer", 
                userSelect: "none", 
                color: i === selectedDayIndex ? "#1a3a6b" : "#445",
                borderBottom: i === selectedDayIndex ? "3px solid #1a3a6b" : "1px solid #edf0f7",
              }}
            >
              {day}
              {i === TODAY_INDEX && (
                <div style={{ fontSize: 9, fontWeight: 700, color: "#3b82f6", marginTop: 2 }}>TODAY</div>
              )}
            </div>
          ))}

          {/* Hour rows */}
          {HOURS.map((hour, hi) => (
            <React.Fragment key={hour}>
              
              <div style={{
                fontSize: 11, color: "#889", textAlign: "right",
                paddingRight: 10, paddingTop: 6, height: ROW_HEIGHT,
                borderTop: hi !== 0 ? "1px solid #edf0f7" : "none", 
                boxSizing: "border-box" 
              }}>
                {hour}
              </div>

              {/* Day cells */}
              {DAYS.map((day, di) => {
                const timers = TIMER_DATA[day] || [];
                const hourNum = HOUR_START + hi; 
                
                const cellTimers = timers.filter(t => {
                  const [sh] = t.start.split(":").map(Number);
                  return sh === hourNum;
                });
                
                return (
                  <div key={`${day}-${hourNum}`} style={{
                    height: ROW_HEIGHT,
                    borderTop: hi !== 0 ? "1px solid #edf0f7" : "none",
                    borderLeft: "1px solid #edf0f7",
                    background: "transparent",
                    position: "relative",
                    boxSizing: "border-box" 
                  }}>
                    {cellTimers.map((t, ti) => {
                      const [sh, sm] = t.start.split(":").map(Number);
                      let [eh, em] = t.end.split(":").map(Number);
                      
                      if (eh === 0 && em === 0) eh = 24;
                      
                      // 1. หาจำนวนเวลาเป็น "นาที"
                      const totalMins = (eh * 60 + em) - (sh * 60 + sm);
                      
                      // 2. แปลง นาที เป็น Pixel 
                      const topOffsetPx = (sm / 60) * ROW_HEIGHT; 
                      const heightPx = (totalMins / 60) * ROW_HEIGHT; 
                      
                      return (
                        <div key={ti} style={{
                          position: "absolute", 
                          top: topOffsetPx + 1, // +1 เพื่อขยับลงมาไม่ให้ทับเส้นขอบบนตาราง
                          left: 4, right: 4,
                          
                          height: heightPx - 1, // -1 เพื่อไม่ให้ทับขอบล่าง
                          
                          background: di === TODAY_INDEX ? "#dbeafe" : "#e8f0fe",
                          borderRadius: 6,
                          borderLeft: `4px solid ${di === TODAY_INDEX ? "#1a3a6b" : "#4f80d0"}`,
                          
                          // ปรับ padding บนล่างให้สมดุลและไม่ดันความสูง
                          padding: "4px 8px", 
                          overflow: "hidden", 
                          zIndex: 10,
                          
                          boxSizing: "border-box", // บังคับไม่ให้ padding ขยายกล่องเกิน height
                          
                          // จัดเนื้อหาให้อยู่ตรงกลางเสมอ
                          display: "flex",
                          flexDirection: "column",
                          justifyContent: "center"
                        }}>
                          <div style={{ fontSize: 11, color: "#1a3a6b", fontWeight: 700 }}>
                            🕐 {t.start} - {t.end}
                          </div>
                          
                          {/* ถ้ากล่องเตี้ยไป (ตั้งเวลาน้อยกว่า ~40 นาที) จะซ่อนรายละเอียดอุณหภูมิไม่ให้ล้น */}
                          {heightPx > 40 && (
                            <div style={{ display: "flex", gap: 8, marginTop: 4, alignItems: "baseline" }}>
                              <div>
                                <div style={{ fontSize: 9, color: "#667", fontWeight: 600, textTransform: "uppercase" }}>MODE</div>
                                <div style={{ fontSize: 12, fontWeight: 700, color: "#334" }}>{t.mode}</div>
                              </div>
                              <div>
                                <div style={{ fontSize: 9, color: "#667", fontWeight: 600, textTransform: "uppercase" }}>TEMP</div>
                                <div style={{ fontSize: 15, fontWeight: 800, color: "#1a3a6b" }}>{t.temp}°C</div>
                              </div>
                            </div>
                          )}
                        </div>
                      );
                    })}
                    
                    {timers.some(t => {
                      const [sh] = t.start.split(":").map(Number);
                      let [eh, em] = t.end.split(":").map(Number);
                      if (eh === 0 && em === 0) eh = 24;
                      return sh !== hourNum && sh < hourNum && eh > hourNum;
                    }) && (
                      <div style={{
                        position: "absolute", top: 0, left: 4, right: 4, bottom: 0,
                        background: di === TODAY_INDEX ? "#dbeafe" : "#e8f0fe",
                        borderLeft: `4px solid ${di === TODAY_INDEX ? "#1a3a6b" : "#4f80d0"}`,
                        opacity: 0.6,
                      }} />
                    )}
                  </div>
                );
              })}
            </React.Fragment>
          ))}
        </div>
      </div>

      {showAddModal && (
        <AddTimerModal 
          device={device} 
          onClose={() => setShowAddModal(false)} 
          initialDay={DAYS[selectedDayIndex]} 
        />
      )}

      {showAddFileModal && (
        <AddFileTimerModal 
          onClose={() => setShowAddFileModal(false)} 
        />
      )}
    </div>
  );
};

/* ── Device Details panel ─────────────────────────────────────── */
const DeviceDetails = ({ device, onClose, onOpenTimer }) => {
  const [isOn, setIsOn] = useState(device.status === "ON");
  const [mode, setMode] = useState(device.mode);
  const [temp, setTemp] = useState(device.temp);

  return (
    <div style={{
      position: "absolute", top: 24, left: 24,
      width: 340,
      background: "#fff",
      borderRadius: 16,
      boxShadow: "0 10px 40px rgba(26,42,107,0.15)",
      zIndex: 10,
      overflow: "hidden",
      animation: "slideIn 0.2s ease",
    }}>
      <style>{`@keyframes slideIn { from { opacity:0; transform:translateY(10px); } to { opacity:1; transform:translateY(0); } }`}</style>

      <div style={{ padding: "20px 24px 0" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 16 }}>
          <h2 style={{ margin: 0, fontSize: 18, fontWeight: 800, color: "#0d1f4c" }}>Device Details</h2>
          <button onClick={onClose}
            style={{ background: "none", border: "none", cursor: "pointer", fontSize: 18, color: "#99a", lineHeight: 1, padding: "2px 6px" }}>
            ✕
          </button>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 14 }}>
          <div style={{ width: 56, height: 40, background: "#dde3ef", borderRadius: 6, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
            <img
                      src={toolImage}
                      alt="logo"
                      style={{
                        height: 45,
                        width: 45,
                        objectFit: "cover",
                        borderRadius: 4,
                        padding: 2,
                      }}  
                      ></img>
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ fontWeight: 800, fontSize: 17, color: "#0d1f4c" }}>{device.id}</div>
          </div>
          <Toggle value={isOn} onChange={setIsOn} />
        </div>

        <div style={{ fontSize: 16, color: "#334", marginBottom: 4 }}>
          <span style={{ fontWeight: 600 }}>Mode : </span>
          <span style={{ color: "#3b82f6", fontWeight: 700 }}>{mode} </span>
          <span style={{ color: "#3b82f6" }}>❄</span>
        </div>
        <div style={{ fontSize: 13, color: "#889", marginBottom: 16 }}>
          <span style={{ fontWeight: 600 }}>Last active</span>{"  "}25/07/2568 : Time 08:00-18:00
        </div>

        <div style={{ fontWeight: 700, fontSize: 16, color: "#0d1f4c", marginBottom: 12 }}>Set up the device</div>

        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <div style={{ display: "flex", background: "#f0f3f8", borderRadius: 10, padding: 4, gap: 4 }}>
            {MODE_OPTIONS.map(({ key, icon }) => (
              <button key={key} onClick={() => setMode(key)}
                style={{
                  width: 50, height: 44, borderRadius: 8, border: "none",
                  background: mode === key ? "#1a3a6b" : "transparent",
                  color: mode === key ? "#fff" : "#667",
                  fontSize: 18, cursor: "pointer",
                  transition: "all 0.15s",
                }}
              >{icon}</button>
            ))}
          </div>
          <div style={{ flex: 1 }} />
          {/* Schedule button */}
          <button
            onClick={onOpenTimer}
            style={{
              width: 46, height: 46, borderRadius: 10,
              background: "#1a2e6b", color: "#fff",
              border: "none", fontSize: 20, cursor: "pointer",
              display: "flex", alignItems: "center", justifyContent: "center",
              boxShadow: "0 4px 12px rgba(26,46,107,0.2)"
            }}>🕐</button>
        </div>

        <TempDial temp={temp} />
      </div>

      <div style={{ display: "flex", justifyContent: "center", gap: 24, padding: "0 24px 24px" }}>
        {[{ sym: "-", fn: () => setTemp((t) => Math.max(18, t - 1)) },
          { sym: "+", fn: () => setTemp((t) => Math.min(30, t + 1)) }].map(({ sym, fn }) => (
          <button key={sym} onClick={fn}
            style={{
              width: 56, height: 56, borderRadius: "50%",
              background: "linear-gradient(145deg, #e6eaf2, #d0d7e8)",
              boxShadow: "4px 4px 10px rgba(0,0,0,0.1), -3px -3px 8px #fff",
              border: "none", fontSize: 24, fontWeight: 700, color: "#445",
              cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center",
            }}
          >{sym}</button>
        ))}
      </div>
    </div>
  );
};

/*--------------------- img ----------------------*/
const FloorPlan = () => {
  const [zoom, setZoom] = useState(1);

  const zoomIn = () => setZoom((prev) => Math.min(prev + 0.2, 3));
  const zoomOut = () => setZoom((prev) => Math.max(prev - 0.2, 0.5));
  const resetZoom = () => setZoom(1);

  // สไตล์พื้นฐานของปุ่มให้เหมือนกัน
  const btnStyle = {
    width: 44,
    height: 44,
    border: "none",
    background: "#fff",
    color: "#1a3a6b",
    fontSize: 22,
    fontWeight: 400,
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    outline: "none",
  };

  return (
    <div
      style={{
        position: "relative",
        width: "100%",
        height: "100%",
        overflow: "hidden",
        background: "#f8fafd", // สีพื้นหลังกลมกลืนกับหน้าเว็บ
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      {/* Map */}
      <img
        src="/image/map.png"
        alt="map"
        style={{
          width: "100%",
          height: "100%",
          objectFit: "contain", // ให้รูปอยู่ในกรอบพอดีไม่เบี้ยว
          transform: `scale(${zoom})`,
          transformOrigin: "center",
          transition: "transform 0.3s cubic-bezier(0.25, 0.8, 0.25, 1)", // ซูมสมูทขึ้น
        }}
      />

      {/* Floating Zoom Controls */}
      <div
        style={{
          position: "absolute",
          bottom: 24,
          right: 24,
          display: "flex",
          flexDirection: "column",
          background: "#fff",
          borderRadius: 10,
          boxShadow: "0 4px 14px rgba(13, 31, 76, 0.12)", // เงาสวยๆ
          border: "1px solid #dce3ef",
          overflow: "hidden", // ให้ปุ่มด้านในโค้งตามกรอบ
          zIndex: 10,
        }}
      >
        <button onClick={zoomIn} style={btnStyle} title="Zoom In">
          +
        </button>
        
        {/* เส้นคั่นระหว่างปุ่ม */}
        <div style={{ height: 1, background: "#dce3ef", width: "100%" }} />
        
        <button onClick={zoomOut} style={btnStyle} title="Zoom Out">
          −
        </button>

        {/* ถ้าซูมอยู่ ให้แสดงปุ่ม Reset */}
        {zoom !== 1 && (
          <>
            <div style={{ height: 1, background: "#dce3ef", width: "100%" }} />
            <button 
              onClick={resetZoom} 
              style={{ ...btnStyle, fontSize: 18, color: "#8a97ab" }} 
              title="Reset Zoom"
            >
              ↺
            </button>
          </>
        )}
      </div>
    </div>
  );
};

/* ── Main page ────────────────────────────────────────────────── */
export default function ControlRoom() {
  // ✅ ตัวแปร State ต่างๆ กลับมาแล้ว!
  const [selBuilding, setSelBuilding] = useState(["Building A"]);
  const [selFloor, setSelFloor] = useState(["Floor 1st"]);
  const [selDevice, setSelDevice] = useState(["Air conditioner"]);
  const [search, setSearch] = useState("");

  //time
  const [currentTime, setCurrentTime] = useState(new Date());
  useEffect(() => {
    // สร้าง timer เพื่ออัปเดตเวลาทุกๆ 1 วินาที
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    // ทำความสะอาด timer เมื่อคอมโพเนนต์ถูกถอดออก
    return () => clearInterval(timer);
  }, []);
  const formatDateTime = (date) => {
    const day = date.toLocaleDateString('en-EN', { weekday: 'long' }); // วัน (เช่น วันจันทร์)
    const dateStr = date.toLocaleDateString('en-EN', { day: 'numeric', month: 'long' }); // วันที่และเดือน (เช่น 20 ตุลาคม)
    const year = date.getFullYear() + 543; // ปี พ.ศ.

    return { day, dateStr, year };
  };
  const { day, dateStr, year } = formatDateTime(currentTime);

  // 🌟 เพิ่มฟังก์ชันสำหรับกรองข้อมูลตรงนี้ 🌟
  const filteredDevices = AC_LIST.filter(device => {
    // 1. กรองตึก: ถ้าไม่เลือกอะไรเลย (length = 0) ให้แสดงทั้งหมด แต่ถ้าเลือก ให้เช็คว่า device มีคุณสมบัติตรงกับอันใดอันหนึ่งที่เลือกไว้ไหม (OR)
    const matchBuilding = selBuilding.length === 0 || selBuilding.includes(device.building);
    
    // 2. กรองชั้น: ใช้ตรรกะเดียวกัน
    const matchFloor = selFloor.length === 0 || selFloor.includes(device.floor);
    
    // 3. กรองประเภทอุปกรณ์
    const matchType = selDevice.length === 0 || selDevice.includes(device.type);

    // 4. กรองจากช่อง Search พิมพ์ชื่อ
    const matchSearch = search === "" || device.id.toLowerCase().includes(search.toLowerCase());

    // อุปกรณ์ที่จะถูกนำไปแสดง ต้องผ่านเงื่อนไขที่เลือกไว้ในแต่ละหมวด
    return matchBuilding && matchFloor && matchType && matchSearch;
  });
  
  const [activeDevice, setActiveDevice] = useState(null);
  const [timerDevice, setTimerDevice] = useState(null);

  const toggle = (setter, current, item) =>
    setter(current.includes(item) ? current.filter((i) => i !== item) : [...current, item]);

  const onCount = AC_LIST.filter((d) => d.status === "ON").length;
  const offCount = AC_LIST.filter((d) => d.status === "OFF").length;

  const handleCardClick = (device) => {
    if (timerDevice) {
      setTimerDevice(device);
    } else {
      setActiveDevice((prev) => (prev?.id === device.id ? null : device));
    }
  };

  const handleOpenTimer = (device) => {
    setTimerDevice(device);
    setActiveDevice(null);
  };

  const handleBackToDetail = () => {
    setTimerDevice(null);
  };

  //main page
  return (
    <div style={{ display: "flex", height: "100vh", width: "100vw", fontFamily: "'Segoe UI', sans-serif", background: "#f5f7fc", overflow: "hidden" }}>

      {/* ✅ เรียกใช้ NavBar ที่นำเข้ามาตรงนี้ */}
      <NavBar />

      {/* Main Content Area */}
      <div style={{ flex: 1, display: "flex", flexDirection: "column", overflow: "hidden" }}>
        
        {/* Header */}
<div style={{ padding: "20px 32px 16px", borderBottom: "1px solid #dce3ef", background: "#fff", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
  <h1 style={{ margin: 0, fontSize: 26, fontWeight: 800, color: "#0d2147", letterSpacing: "-0.02em" }}>Control Room</h1>
  
  {/* ส่วนแสดงวันที่และเวลา */}
  <div style={{ textAlign: "right", fontFamily: "inherit" }}>
    <div style={{ fontSize: 20, fontWeight: 700, color: "#0d2147", lineHeight: "1.2em" }}>
      {day} {dateStr} {year}
    </div>
  </div>
</div>

        {/* Filters */}
        <div style={{ padding: "16px 32px", background: "#fff", borderBottom: "1px solid #dce3ef", display: "flex", gap: 20, flexWrap: "wrap", alignItems: "flex-start" }}>
          <SelectionColumn title="Select Building" items={BUILDINGS} selected={selBuilding}
            onToggle={(i) => toggle(setSelBuilding, selBuilding, i)} onClear={() => setSelBuilding([])} />
          <SelectionColumn title="Select Floor" items={FLOORS} selected={selFloor}
            onToggle={(i) => toggle(setSelFloor, selFloor, i)} onClear={() => setSelFloor([])} />
          <SelectionColumn title="Select Device" items={DEVICES} selected={selDevice}
            onToggle={(i) => toggle(setSelDevice, selDevice, i)} onClear={() => setSelDevice([])} />
          
          <div style={{ minWidth: 220, flex: 1.5 }}>
            <div style={{ fontSize: 11, fontWeight: 700, color: "#1a3a6b", letterSpacing: "0.08em", marginBottom: 8, textTransform: "uppercase" }}>Search Sensor</div>
            <div style={{ display: "flex", alignItems: "center", border: "1.5px solid #dce3ef", borderRadius: 6, padding: "8px 14px", background: "#f8fafd", gap: 8 }}>
              <span style={{ color: "#99a", fontSize: 16 }}>🔍</span>
              <input placeholder="Device Name or ID..." value={search} onChange={(e) => setSearch(e.target.value)}
                style={{ border: "none", background: "transparent", outline: "none", fontSize: 14, color: "#334", width: "100%" }} />
            </div>
          </div>
        </div>

        {/* Content Box */}
        <div style={{ flex: 1, display: "flex", overflow: "hidden" }}>

          {/* Device list */}
          <div style={{ width: 340, borderRight: "1px solid #dce3ef", background: "#fff", display: "flex", flexDirection: "column", flexShrink: 0 }}>
            <div style={{ padding: "14px 20px", display: "flex", alignItems: "center", justifyContent: "space-between", borderBottom: "1px solid #edf0f7" }}>
              <span style={{ fontWeight: 800, fontSize: 16, color: "#1a3a6b" }}>Air Conditioner</span>
              <span style={{ fontSize: 13, color: "#667", background: "#f0f3f8", padding: "4px 12px", borderRadius: 12, fontWeight: 600 }}>Total: {AC_LIST.length}</span>
            </div>
            <div style={{ padding: "10px 20px", display: "flex", gap: 8, borderBottom: "1px solid #edf0f7", background: "#fcfdf" }}>
              <span style={{ background: "#22c55e", color: "#fff", fontSize: 12, fontWeight: 700, padding: "4px 12px", borderRadius: 20 }}>• ON {onCount}</span>
              <span style={{ background: "#ef4444", color: "#fff", fontSize: 12, fontWeight: 700, padding: "4px 12px", borderRadius: 20 }}>• OFF {offCount}</span>
            </div>
            <div style={{ overflowY: "auto", flex: 1 }}>
              {/* Device list */}
<div style={{ padding: "0 16px 16px", overflowY: "auto", flex: 1 }}>
  {/* 🌟 เปลี่ยน AC_LIST เป็น filteredDevices ตรงนี้ 🌟 */}
  {filteredDevices.length > 0 ? (
    filteredDevices.map((device) => (
      <AcCard 
        key={device.id} 
        device={device}
        isActive={timerDevice ? timerDevice.id === device.id : activeDevice?.id === device.id}
        onClick={() => handleCardClick(device)} 
      />
    ))
  ) : (
    // เผื่อในกรณีที่ติ๊กเลือกแล้วไม่เจอแอร์ที่มีคุณสมบัตินั้นเลย
    <div style={{ textAlign: "center", color: "#8a97ab", marginTop: 40, fontSize: 14 }}>
      No devices found.
    </div>
  )}
</div>
            </div>
          </div>

          {/* Right panel: Floor Plan / Timer Schedule */}
          {timerDevice ? (
            <TimerSchedule device={timerDevice} onBack={handleBackToDetail} />
          ) : (
            <div style={{ flex: 1, background: "#f8fafd", position: "relative", display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden" }}>
              <div style={{ position: "absolute", top: 16, right: 24, background: "#fff", border: "1.5px solid #dce3ef", borderRadius: 6, padding: "6px 14px", fontSize: 13, fontWeight: 800, color: "#334", zIndex: 2, boxShadow: "0 2px 6px rgba(0,0,0,0.05)" }}>
                2D MAP
              </div>
              <FloorPlan />
              
              {activeDevice && (
                <DeviceDetails
                  key={activeDevice.id}
                  device={activeDevice}
                  onClose={() => setActiveDevice(null)}
                  onOpenTimer={() => handleOpenTimer(activeDevice)}
                />
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}