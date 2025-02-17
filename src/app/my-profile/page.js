"use client";
import { useSession } from "next-auth/react";
import React from "react";
import { redirect } from "next/navigation";
import "./MyProfile.css"; // Import the CSS file

export const dynamic = "force-dynamic";

function MyProfile() {
  const { data: session } = useSession({
    required: true,
    onUnauthenticated() {
      redirect("/signin");
    },
  });

  return (
    <div className="profile-container">
      <div className="profile-card">
        <h3>
          Logged in as: <span className="highlight">{session?.user?.name}</span>
        </h3>
        <h4>Email: {session?.user?.email}</h4>
      </div>
    </div>
  );
}

export default MyProfile;
