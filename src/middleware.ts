import { NextRequest, NextResponse } from "next/server";
import { PATHS } from "./components/navigation/constants";

export function middleware(request: NextRequest) {
  const access = request.cookies.get("access_token")?.value;

  // Only run this logic for protected routes
  const isLoginPage = request.nextUrl.pathname === "/login";
  const isSignupPage = request.nextUrl.pathname === "/signup";

  const isAuthRoute = isLoginPage || isSignupPage;

  const isProtectedRoute =
    request.nextUrl.pathname.startsWith(PATHS.BOOKINGS) ||
    request.nextUrl.pathname.startsWith(PATHS.COACHES) ||
    request.nextUrl.pathname.startsWith(PATHS.TEAMS) ||
    request.nextUrl.pathname.startsWith(PATHS.TOURNAMENTS) ||
    request.nextUrl.pathname.startsWith(PATHS.SETTINGS);

  // redirect unauthenticated users to login page, who are trying to access protected route
  if (!access && isProtectedRoute) {
    return NextResponse.redirect(new URL("/login", request.url));
  }

  if (access && isAuthRoute) {
    // Prevent logged-in users from accessing login/signup again
    return NextResponse.redirect(new URL(PATHS.BOOKINGS, request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/login",
    "/signup",
    "/bookings/:path*",
    "/coaches/:path*",
    "/teams/:path*",
    "/tournaments/:path*",
    "/settings/:path*",
  ],
};
