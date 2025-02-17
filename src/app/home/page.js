"use client";

import { useSession } from "next-auth/react";
import { redirect } from "next/navigation";
import { useState, useEffect } from "react";
import Link from "next/link";
import Logout from "../../../components/Logout";

export const dynamic = "force-dynamic";

function Posts(props) {
  const { data: session } = useSession({
    required: true,
    onUnauthenticated() {
      redirect("/signin");
    },
  });

  const [posts, setPosts] = useState([]);
  const [responseMsg, setResponseMsg] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isEnd, setIsEnd] = useState(false);

  const fetchData = async () => {
    let responseData;
    try {
      setResponseMsg("");
      setIsLoading(true);
      const response = await fetch(`/api/products`, {
        headers: {
          "Content-Type": "application/json",
          skip: posts.length,
        },
      });

      responseData = await response.json();
      if (response.status !== 200) {
        throw new Error(responseData.message);
      }

      const products = responseData.products;
      console.log("PRODUCTS", products);

      setPosts((prev) => {
        return [...prev, ...products];
      });

      if (products.length < 3) {
        setIsEnd(true);
      }
      setIsLoading(false);
    } catch (error) {
      const errorMessage = "ERROR : " + error.message;
      setResponseMsg(errorMessage);
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <div className="home">
      {/* Check if the user is authenticated, then show logout as an icon */}
      {session ? (
        <div>
          <Logout />
        </div>
      ) : null}

      {responseMsg !== "" ? <h2>{responseMsg}</h2> : null}
      {isLoading === true ? (
        <h2>Loading...</h2>
      ) : posts?.length === 0 ? (
        <h2>No posts found!</h2>
      ) : (
        <div className="postsContainer">
          {posts?.map((item) => (
            <div key={item._id} className="product">
              <h3 className="creatorName">
                {session?.sub === item.creator
                  ? item.creatorName
                  : "anonymous user"}
              </h3>
              <h2>{item.title}</h2>

              <Link
                style={{
                  marginTop: "50px",
                  display: "flex", // To make it behave like a button
                  flexWrap:"wrap",
                  padding: "10px 20px",    // Add padding to make it look like a button
                  backgroundColor: "rgb(5, 97, 69)", // Set the background color to green
                  color: "white",          // Text color to white
                  textDecoration: "none",  // Remove underline from the link
                  borderRadius: "5px",     // Rounded corners for the button
                  textAlign: "center",     // Center align the text
                  cursor: "pointer",       // Pointer cursor for button-like interaction
                  transition: "background-color 0.3s ease", // Smooth transition effect
                }}
                href={{
                  pathname: `/post/${item._id}`,
                  query: {
                    title: item.title,
                    description: item.description,
                    creatorName:
                      session?.sub === item.creator
                        ? item.creatorName
                        : "anonymous user",
                    creator: item.creator,
                    upvotes: item.upvotes.length,
                    downvotes: item.downvotes.length,
                    upvoter:
                      item.upvotes.filter((i) => i === session?.sub).length === 0
                        ? ""
                        : session.sub,
                    downvoter:
                      item.downvotes.filter((i) => i === session?.sub).length === 0
                        ? ""
                        : session?.sub,
                  },
                }}
              >
                View Full Post
              </Link>
            </div>
          ))}
        </div>
      )}
      {isEnd === true ? null : (
        <button className="loadMoreButton" onClick={fetchData}>
          Load more...
        </button>
      )}

      <style jsx>{`
        /* Basic Layout */
        .home {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 20px;
          padding: 20px;
          position: relative;
        }

        .postsContainer {
          display: flex;
          flex-wrap: wrap; /* Enable wrapping of posts */
          justify-content: space-between;
          width: 100%;
          max-width: 900px;
        }

        .product {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          border-radius: 8px;
          padding: 15px;
          gap: 10px;
          width: 48%; /* Adjust to fit 2 items per row */
          background-color: #1e293b;
          color: #f8fafc;
          margin-bottom: 15px;
          box-shadow: 0px 4px 8px rgba(0, 0, 0, 0.1);
          transition: transform 0.3s ease;
        }

        .product:hover {
          transform: scale(1.05);
        }

        h3 {
          font-size: 14px;
          color: #b3b3b3;
        }

        h2 {
          font-size: 20px;
          color: #f8fafc;
          margin-bottom: 10px;
        }

        /* Button Styling */
        .loadMoreButton {
          background-color: rgb(5, 97, 69);
          color: #ffffff;
          padding: 10px 20px;
          border: none;
          border-radius: 8px;
          cursor: pointer;
          font-size: 16px;
          transition: background-color 0.2s ease;
        }

        .loadMoreButton:hover {
          background-color: rgb(35, 150, 86);
        }

        .loadMoreButton:active {
          transform: scale(0.98);
        }

        /* Logout Icon */
        .logout {
          position: absolute;
          top: 10px;
          left: 10px;
          cursor: pointer;
        }

        .logout svg {
          width: 30px;
          height: 30px;
          color: #f8fafc;
          transition: transform 0.3s ease;
        }

        .logout svg:hover {
          transform: scale(1.2);
        }

        /* Response/Error Message */
        h2 {
          text-align: center;
          color: #f8fafc;
          font-size: 18px;
          margin-top: 20px;
        }
      `}</style>
    </div>
  );
}

export default Posts;
