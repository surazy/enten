"use client";
import { signOut } from "next-auth/react";
import React from "react";

function Logout(props) {
  return (
    <div
      style={{
        position: "absolute", // Absolute positioning to place it at the top left
        top: "10px",          // Distance from the top
        left: "10px",         // Distance from the left
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        zIndex: 10,           // Ensures it stays on top of other content
      }}
    >
      <button onClick={() => signOut()} style={{ border: "none", background: "none", cursor: "pointer" }}>
        <img
          src="/icons/logout.svg" // Your SVG file path
          alt="Logout"
          className="logout"
          style={{
            width: "30px",
            height: "30px",
          }}
        />
      </button>
    </div>
  );
}

export default Logout;
