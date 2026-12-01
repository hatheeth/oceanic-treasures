// client/middleware.ts
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(request: NextRequest) {
  // 1. Check for a mock session cookie (We'll set this later for testing)
  const isAdmin = request.cookies.get("admin_session")?.value === "true";

  // 2. Protect all routes starting with /admin
  if (request.nextUrl.pathname.startsWith("/admin")) {
    if (!isAdmin) {
      
      return NextResponse.redirect(new URL("/login", request.url));
    }
  }

  // 3. Allow request to continue if authenticated
  return NextResponse.next();
}

// Only run middleware on the /admin routes
export const config = {
  matcher: "/admin/:path*",
};