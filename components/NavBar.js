"use client";
import { useSession } from "next-auth/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import React, { useState, useRef } from "react";
import Image from "next/image";
import hamburger from "../public/images/hamburger.png";
import close from "../public/images/close.png";

function NavBar() {
  const menuRef = useRef();
  const pathname = usePathname();
  const { data: session } = useSession();
  const [menuIsOpen, setMenuIsOpen] = useState(false);

  const handleMenu = () => {
    setMenuIsOpen((prev) => !prev);
  };

  return (
    <>
      <div style={styles.ham} onClick={handleMenu}>
        <Image 
          src={menuIsOpen ? close : hamburger}  
          width={menuIsOpen ? 30 : 50}  
          height={menuIsOpen ? 30 : 50} 
          alt="Menu"
        />
      </div>

      <nav ref={menuRef} style={menuIsOpen ? { ...styles.navbar, ...styles.open } : styles.navbar}>
        {session?.sub ? (
          <>
            <Link 
              onClick={handleMenu} 
              href="/my-profile" 
              style={{ ...styles.link, color: pathname === "/my-profile" ? "white" : "grey" }}
            >
              My Profile
            </Link>

            <Link 
              onClick={handleMenu} 
              href="/" 
              style={{ ...styles.link, color: pathname === "/" ? "white" : "grey" }}
            >
              All Posts
            </Link>

            <Link 
              onClick={handleMenu} 
              href="/post/create" 
              style={{ ...styles.link, color: pathname === "/post/create" ? "white" : "grey" }}
            >
              Create Post
            </Link>

            <Link 
              onClick={handleMenu} 
              href="/chatroom" 
              style={{ ...styles.link, color: pathname === "/chatroom" ? "white" : "grey" }}
            >
              Chat Room
            </Link>
          </>
        ) : null}
      </nav>
    </>
  );
}

export default NavBar;

const styles = {
  ham: {
    position: "fixed",
    top: "20px",
    right: "20px",
    cursor: "pointer",
    zIndex: 1000,
  },
  navbar: {
    position: "fixed",
    top: 0,
    right: "-250px",
    width: "250px",
    height: "100vh",
    background: "rgba(0, 0, 0, 0.85)",
    backdropFilter: "blur(10px)",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    transition: "right 0.3s ease-in-out",
    zIndex: 999,
    padding: "20px",
  },
  open: {
    right: "0px",
  },
  link: {
    fontSize: "1.2rem",
    fontWeight: "bold",
    textDecoration: "none",
    padding: "15px",
    marginBottom: "10px",
    display: "block",
    transition: "color 0.3s ease",
  },
};
