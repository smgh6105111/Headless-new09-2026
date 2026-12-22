// src/app/api/comments/route.js
import { NextResponse } from "next/server";

export async function POST(request) {
  try {
    const body = await request.json();

    const wpUrl = process.env.NEXT_PUBLIC_WP_API_URL?.replace(/\/+$/, "");
    const username = process.env.WP_USERNAME;
    const applicationPassword = process.env.WP_APPLICATION_PASSWORD;

    if (!wpUrl || !username || !applicationPassword) {
      console.error(
        "Missing WordPress API or authentication environment variable.",
      );
      return NextResponse.json(
        { message: "WordPress API or authentication is not configured." },
        { status: 500 },
      );
    }

    const wpPayload = {
      post: Number(body.post),
      author_name: String(body.author_name ?? "").trim(),
      author_email: String(body.author_email ?? body.email ?? "").trim(),
      content: String(body.content ?? "").trim(),
    };

    // console.log("Payload sent to WordPress:", wpPayload);

    const credentials = Buffer.from(
      `${username}:${applicationPassword}`,
    ).toString("base64");

    const wpResponse = await fetch(`${wpUrl}/wp/v2/comments`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Basic ${credentials}`,
      },
      body: JSON.stringify(wpPayload),
      cache: "no-store",
    });

    const data = await wpResponse.json();

    if (!wpResponse.ok) {
      console.error("WordPress API rejected request:", data);
      return NextResponse.json(data, { status: wpResponse.status });
    }

    return NextResponse.json(data, { status: wpResponse.status });
  } catch (error) {
    console.error("Comments route error:", error);
    return NextResponse.json(
      { message: "Unable to submit comment." },
      { status: 500 },
    );
  }
}
