import { NextResponse } from "next/server";
import commentModal from "../../../../../utlis/model/comment";
import connectToDB from "../../../../../utlis/connectMongo";
import { getToken } from "next-auth/jwt";
import jwt from "jsonwebtoken";
import { getServerSession } from "next-auth";

export const dynamic = "force-dynamic";

export async function POST(request) {
  if (request.method !== "POST") {
    return NextResponse.json({ message: "Invalid request" }, { status: 409 });
  }

  const session = await getServerSession();
  if (!session) {
    return NextResponse.json({ message: "Not authorized!" }, { status: 401 });
  }

  await connectToDB();

  const token = await getToken({ req: request });
  if (!token) {
    return NextResponse.json({ message: "Invalid token!" }, { status: 401 });
  }

  let decoded, creator, creatorName;
  try {
    if (token.idToken) {
      decoded = jwt.decode(token.idToken);
      creatorName = decoded.given_name;
      creator = decoded.sub;
    } else {
      decoded = jwt.verify(token.jwt, process.env.NEXTAUTH_SECRET);
      creator = decoded.sub;
      creatorName = decoded.name;
    }
  } catch (error) {
    return NextResponse.json({ message: "Token verification failed!" }, { status: 401 });
  }

  try {
    const { postId, text } = await request.json();
    
    // Validate input
    if (!postId || !text.trim()) {
      return NextResponse.json({ message: "Post ID and text are required!" }, { status: 400 });
    }

    // Sanitize text to avoid unwanted characters
    const sanitizedText = text.trim();

    // Create a new comment with the sanitized text
    const newComment = new commentModal({
      text: sanitizedText,
      creator,
      belongsTo: postId,
      creatorName,
    });

    await newComment.save();

    // Return the comment response
    return NextResponse.json(
      {
        message: "Successfully posted comment!",
        comment: {
          id: newComment._id,
          text: newComment.text,
          creatorName: newComment.creatorName,
          createdAt: newComment.createdAt, // Return the createdAt field as well
        },
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Error saving comment:", error);
    return NextResponse.json(
      { message: "Something went wrong" },
      { status: 500 }
    );
  }
}
