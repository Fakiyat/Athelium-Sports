import { NextRequest, NextResponse } from "next/server";

export async function POST(req: Request) {
  const { access, refresh } = await req.json();

  const response = NextResponse.json({ message: "Token set in cookies" });

  response.cookies.set("access_token", access, {
    httpOnly: true,
    secure: true,
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60, // 1 hour
  });

  response.cookies.set("refresh_token", refresh, {
    httpOnly: true,
    secure: true,
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24, // 1 day
  });

  return response;
}

//ApI route that can read HTTP-Only cookies, its used to get the access and refresh token
export async function GET(req: NextRequest) {
  const accessToken = req.cookies.get("access_token")?.value;
  const refreshToken = req.cookies.get("refresh_token")?.value;

  if (!accessToken || !refreshToken) {
    return NextResponse.json({ error: "No tokens found" }, { status: 401 });
  }

  return NextResponse.json({
    access_token: accessToken,
    refresh_token: refreshToken,
  });
}
