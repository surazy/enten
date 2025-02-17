"use client";
import React, { useRef, useState } from "react";
import { useSession } from "next-auth/react";
import { redirect } from "next/navigation";

export const dynamic = "force-dynamic";

function Page() {
  const textAreaRef = useRef(null);
  const [title, setTitle] = useState("");
  const [Desc, setDesc] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [responseMsg, setResponseMsg] = useState("");

  const { data } = useSession({
    required: true,
    onUnauthenticated() {
      redirect("/signin");
    },
  });

  const handleTitle = (e) => {
    setTitle(e.target.value);
  };

  const handleDesc = (e) => {
    setDesc(e.target.value);
    textAreaRef.current.style.height = "auto";
    textAreaRef.current.style.height = textAreaRef.current.scrollHeight + 30 + "px";
  };

  async function postData() {
    if (title === "" || Desc === "") {
      alert("Please insert title and description correctly.");
      return;
    }

    let responseData;
    try {
      setResponseMsg("");
      setIsLoading(true);
      const response = await fetch(`/api/products/post`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ title: title, description: Desc }),
      });

      responseData = await response.json();
      if (response.status !== 201) {
        throw new Error(responseData.message);
      }
      setIsLoading(false);
    } catch (error) {
      setResponseMsg("ERROR: " + error.message);
      setIsLoading(false);
      return;
    }

    setResponseMsg(responseData.message);
  }

  return (
    <div style={styles.container}>
      {isLoading && <h2 style={styles.loading}>Loading...</h2>}
      {responseMsg && <h2 style={styles.responseMsg}>{responseMsg}</h2>}

      <h2 style={styles.heading}>Post an Anonymous Opinion</h2>

      <input 
        style={styles.inputField} 
        type="text" 
        placeholder="Title" 
        value={title} 
        onChange={handleTitle} 
      />
      
      <textarea
        ref={textAreaRef}
        style={styles.descriptionField}
        placeholder="Description"
        value={Desc}
        onChange={handleDesc}
      />

      <button style={styles.btn} onClick={postData}>
        POST DATA
      </button>
    </div>
  );
}

export default Page;

const styles = {
  container: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    marginTop: "100px",
    background: "rgba(0, 0, 0, 0.85)",
    padding: "40px",
    borderRadius: "15px",
    maxWidth: "500px",
    margin: "auto",
    backdropFilter: "blur(10px)",
    boxShadow: "0 4px 15px rgba(0, 0, 0, 0.2)",
    color: "white",
  },
  heading: {
    fontSize: "1.8rem",
    marginBottom: "20px",
  },
  loading: {
    color: "#ffdd57",
  },
  responseMsg: {
    color: "lightgreen",
    marginBottom: "15px",
  },
  inputField: {
    width: "100%",
    padding: "12px",
    fontSize: "1rem",
    border: "none",
    borderRadius: "8px",
    outline: "none",
    background: "rgba(255, 255, 255, 0.1)",
    color: "white",
    marginBottom: "15px",
    transition: "0.3s ease",
  },
  descriptionField: {
    width: "100%",
    minHeight: "100px",
    padding: "12px",
    fontSize: "1rem",
    border: "none",
    borderRadius: "8px",
    outline: "none",
    background: "rgba(255, 255, 255, 0.1)",
    color: "white",
    resize: "none",
    marginBottom: "15px",
    transition: "0.3s ease",
  },
  btn: {
    padding: "10px 20px",
    fontSize: "1rem",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    background: "rgb(5, 97, 69)",
    color: "black",
    fontWeight: "bold",
    transition: "0.3s ease",
  },
};
