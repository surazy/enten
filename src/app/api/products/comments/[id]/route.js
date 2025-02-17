import { NextResponse } from "next/server";
import commentModal from "../../../../../../utlis/model/comment";
import connectToDB from "../../../../../../utlis/connectMongo";
import { getToken } from "next-auth/jwt";
import jwt from "jsonwebtoken";
import { getServerSession } from "next-auth";

export const dynamic = "force-dynamic";

export async function GET(request, { params }) {
  if (request.method !== "GET") {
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

  const splitParams = params.id.split("---");
  if (splitParams.length !== 2) {
    return NextResponse.json({ message: "Invalid parameters" }, { status: 400 });
  }

  const postId = splitParams[0];
  const skip = parseInt(splitParams[1], 10) || 0;

  try {
    const comments = await commentModal
      .find({ belongsTo: postId })
      .sort({ createdAt: -1 }) // ✅ Newest comments first
      .limit(5)
      .skip(skip)
      .select("creatorName text createdAt"); // ✅ Include timestamps

      console.log(comments)
    return NextResponse.json(
      {
        comments: comments.map((comment) => ({
          id: comment._id,
          text: comment.text,
          creatorName: comment.creatorName,
          createdAt: comment.createdAt ? comment.createdAt.toISOString() : null, // ✅ Convert to ISO string
        })),
      },
      { status: 200 }
    );

  } catch (error) {
    console.error("Error fetching comments:", error);
    return NextResponse.json({ message: "Something went wrong" }, { status: 500 });
  }
}
