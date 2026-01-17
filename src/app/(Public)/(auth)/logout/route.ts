import { NextResponse } from "next/server";

export async function POST() {
  //   const cookieStore = await cookies();
  //   // console.log("refresh cookies : ", cookieStore.get("refresh_token"));
  //   const cookiesHeader = cookieStore
  //     .getAll()
  //     .map((cookie) => `${cookie.name} = ${cookie.value}`)
  //     .join(";");

  //   const res = await fetch("http://127.0.0.1:8000/api/users/logout/", {
  //     method: "POST",
  //     headers: {
  //       Cookie: cookiesHeader,
  //     },
  //   });

  //   if (!res.ok) {
  //     let errorMessage = "Logout failed";
  //     try {
  //       const errorBody = await res.json();
  //       errorMessage = errorBody?.detail || errorMessage;
  //     } catch (err) {
  //       // fallback if backend returned HTML or non-JSON
  //       errorMessage = "Logout failed (invalid response)";
  //     }

  //     return NextResponse.json({ message: errorMessage }, { status: res.status });
  //   }

  //   return NextResponse.json({ message: "Logged out successfully" });
  // }

  const response = NextResponse.json({ message: "Logged out successfully" });
  // Clear cookies
  response.cookies.set("access_token", "", { maxAge: 0, path: "/" });
  response.cookies.set("refresh_token", "", { maxAge: 0, path: "/" });

  return response;
}
