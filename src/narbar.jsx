import React, { useState } from "react";
import logoImage from "../image/logo.jpg";

const menuItems = [
  { label: "DASHBOARD", icon: "📈" },
  { label: "CONTROL ROOM", icon: "🛠️" },
  { label: "MANAGE DEVICE", icon: "📝" },
  { label: "ENERGY", icon: "⚡" },
  { label: "SYSTEM LOGS", icon: "📃" },
];

export default function NavBar() {
  const [active, setActive] = useState(1); // CONTROL ROOM default
  const [open, setOpen] = useState(true);
  const [showSettings, setShowSettings] = useState(false);

  return (
    <aside
      style={{
        width: open ? 240 : 120,
        transition: "0.3s",
        background: "#fff",
        height: "100vh",
        borderRight: "1px solid #eee",
        display: "flex",
        flexDirection: "column",
        position: "relative",
      }}
    >
      {/* Header */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          padding: 16,
          borderBottom: "1px solid #eee",
          gap: 8,
        }}
      >
        <img
          src={logoImage}
          alt="logo"
          style={{
            height: 45,
            width: 45,
            objectFit: "cover",
            borderRadius: 4,
            padding: 2,
          }}
        />

        {/* เพิ่มส่วนข้อความ Schaffner ตรงนี้ */}
        {open && (
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              lineHeight: 1.2,
            }}
          >
            <span
              style={{
                fontSize: 18,
                fontWeight: 800,
                color: "#e31e24", // สีแดงตามโลโก้
                fontFamily: "Arial, sans-serif",
              }}
            >
              Schaffner
            </span>
            <span
              style={{
                fontSize: 8,
                fontWeight: 700,
                color: "#e31e24",
                letterSpacing: "0.5px",
              }}
            >
              MORE POWER TO YOU
            </span>
          </div>
        )}

        {/* Hamburger */}
        <button
          onClick={() => setOpen((o) => !o)}
          style={{
            marginLeft: "auto",
            background: "none",
            border: "none",
            fontSize: 24,
            color: "#1a2340",
            cursor: "pointer",
          }}
        >
          ☰
        </button>
      </div>

      {/* Menu */}
      <nav style={{ flex: 1, padding: "16px 0" }}>
        {menuItems.map((item, idx) => (
          <div
            key={item.label}
            onClick={() => setActive(idx)}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 12,
              padding: "12px 16px",
              margin: "8px 12px",
              borderRadius: 8,
              background: active === idx ? "#1a2c5b" : "transparent",
              color: active === idx ? "#fff" : "#1a2340",
              fontWeight: active === idx ? 700 : 500,
              fontSize: 14,
              cursor: "pointer",
              justifyContent: open ? "flex-start" : "center",
              transition: "0.2s",
            }}
          >
            <span style={{ fontSize: 18 }}>{item.icon}</span>

            {/* ซ่อน text ตอนยุบ */}
            {open && item.label}
          </div>
        ))}
      </nav>

      {/* User Info */}
<div
  style={{
    marginTop: "auto",
    borderTop: "1px solid #eee",
    padding: 12,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    position: "relative", // เพิ่มเพื่อเป็นฐานให้ Popover
  }}
>
  {/* Popover Menu */}
  {open && showSettings && (
    <div
      style={{
        position: "absolute",
        bottom: "100%", // เด้งขึ้นข้างบน
        right: 12,
        left: 12,
        background: "#fff",
        borderRadius: 8,
        boxShadow: "0 -4px 12px rgba(0,0,0,0.1)",
        marginBottom: 8,
        overflow: "hidden",
        zIndex: 10,
      }}
    >
      <div
        style={{
          padding: "12px 16px",
          display: "flex",
          alignItems: "center",
          gap: 12,
          fontSize: 14,
          fontWeight: 600,
          color: "#1a2340",
          background: "#f8f9fb", // สีพื้นหลังอ่อนๆ ตามรูป
          cursor: "pointer",
        }}
      >
        <span style={{ fontSize: 18 }}>👤</span> Edit Profile
      </div>
      <div
        style={{
          padding: "12px 16px",
          display: "flex",
          alignItems: "center",
          gap: 12,
          fontSize: 14,
          fontWeight: 600,
          color: "#e31e24", // สีแดงสำหรับ Log out
          cursor: "pointer",
        }}
      >
        <span style={{ fontSize: 18 }}>↪️</span> Log out
      </div>
    </div>
  )}

  <img
    src="https://randomuser.me/api/portraits/men/32.jpg"
    alt="user"
    style={{
      width: 36,
      height: 36,
      borderRadius: "50%",
    }}
  />

  {open && (
    <>
      <div>
        <div style={{ fontWeight: 600, fontSize: 13 }}>ธนโชค ดวงสาคร</div>
        <div style={{ fontSize: 11, color: "#888" }}>admin39@gmail.com</div>
      </div>

      <span
        onClick={() => setShowSettings(!showSettings)} // คลิกเพื่อเปิด/ปิด
        style={{
          marginLeft: "auto",
          fontSize: 20,
          color: showSettings ? "#1a2c5b" : "#1a2340",
          cursor: "pointer",
          transition: "0.2s",
        }}
      >
        ⚙
      </span>
    </>
  )}
</div>
    </aside>
  );
}