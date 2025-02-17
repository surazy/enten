import { NextResponse } from "next/server";
import connectToDB from "../../../../utlis/connectMongo";
import productModal from "../../../../utlis/model/product";
import { headers } from "next/headers";

export const dynamic = "force-dynamic";

export async function GET(req) {
  await connectToDB();

  const headersList = await headers(); // Await headers() before accessing it
  const skipp = headersList.get("skip");
  const skipValue = parseInt(skipp) || 0; // Ensure a default value

  let products;
  try {
    products = await productModal.find({}).limit(3).skip(skipValue);
  } catch (error) {
    console.log("ERROR: " + error);
    return NextResponse.json(
      { message: "Something went wrong" },
      { status: 500 },
    );
  }

  console.log(products);

  return NextResponse.json({ products }, { status: 200 });
}
