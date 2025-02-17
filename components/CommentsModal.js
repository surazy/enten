"use client";
import React, { useEffect, useRef, useState } from "react";
import styles from "./commentsModal.module.css";

function CommentsModal({ postId, setModalIsOpened }) {
  const [isLoading, setIsLoading] = useState(false);
  const [responseMsg, setResponseMsg] = useState("");
  const [comments, setComments] = useState([]);
  const [loadMore, setLoadMore] = useState(0);
  const [isEndOfComments, setIsEndOfComments] = useState(false);

  const modalRef = useRef(null);

  const fetchComments = async (signal, commentsLength) => {
    try {
      console.log("Comments length:", commentsLength);
      setResponseMsg("");
      setIsLoading(true);
      const response = await fetch(
        `/api/products/comments/${postId + "---" + commentsLength}`,
        { signal: signal }
      );

      const responseData = await response.json();
      console.log("JSON RESPONSE:", responseData);
      if (response.status !== 200) {
        console.error("COMMENT FETCH STATUS ERROR");
        throw new Error(responseData.message);
      }

      const fetchedComments = responseData.comments;
      console.log("PRODUCT COMMENTS", fetchedComments);
      setComments((prev) => [...prev, ...fetchedComments]);
      setIsLoading(false);

      if (fetchedComments.length === 0) {
        setIsEndOfComments(true);
      }
    } catch (error) {
      setResponseMsg(error.message);
      setIsLoading(false);
    }
  };

  const handleModal = () => {
    modalRef.current.className = "modalClosed";
    setTimeout(() => {
      setModalIsOpened(false);
    }, 1000);
  };

  useEffect(() => {
    const controller = new AbortController();
    const { signal } = controller;

    fetchComments(signal, comments.length || 0);

    return () => {
      controller.abort();
    };
  }, [loadMore]);

  // Format Date Function
  const formatDate = (timestamp) => {
    if (!timestamp) return "Unknown Time";
    const date = new Date(timestamp);
    return new Intl.DateTimeFormat("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
    }).format(date);
  };

  return (
    <div className={styles.modalContainer}>
      <div className={styles.actualModal} ref={modalRef}>
        <button
          onClick={handleModal}
          className={styles.closeButton}
        >
          X
        </button>
        <h3 className={styles.modalTitle}>Comments</h3>

        {isLoading && <h4 className={styles.loadingText}>Loading comments...</h4>}
        {responseMsg && <h3 className={styles.errorText}>{responseMsg}</h3>}

        {comments?.map((comment) => (
          <div className={styles.comment} key={comment.id}>
            <div className={styles.commentHeader}>
              <h4 className={styles.commentAuthor}>{comment.creatorName}</h4>
              <span className={styles.commentTime}>{formatDate(comment.createdAt)}</span> {/* Updated to use createdAt */}
            </div>
            <p className={styles.commentText}>{comment.text}</p>
          </div>
        ))}

        {!isEndOfComments && (
          <button className={styles.loadMoreButton} onClick={() => setLoadMore(comments.length)}>
            Load more
          </button>
        )}
      </div>
    </div>
  );
}

export default CommentsModal;
