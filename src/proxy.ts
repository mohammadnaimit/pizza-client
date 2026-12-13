import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";
import { auth } from "./lib/auth";

export async function proxy(request: NextRequest) {
  const session = await auth.api.getSession({
    headers: request.headers,
  });

  if (!session?.user) {
    return NextResponse.redirect(new URL("/signin", request.url));
  }

  const isAddingPizza = request.nextUrl.pathname.startsWith("/add-pizza");
  const role = (session.user as { role?: string }).role;
  if (isAddingPizza && role?.toLowerCase() !== "vendor") {
    return NextResponse.redirect(new URL("/dashboard", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/dashboard/:path*", "/add-pizza/:path*", "/browse-menu/:id"],
};
