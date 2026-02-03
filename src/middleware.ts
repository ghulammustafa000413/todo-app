/**
 * No server-side auth - dashboard protection is client-side (AuthContext).
 * Pass through all routes.
 */
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(_request: NextRequest) {
  return NextResponse.next();
}

export const config = {
  matcher: ["/dashboard/:path*"],
};
