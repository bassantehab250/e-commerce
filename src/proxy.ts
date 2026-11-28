import { getToken } from "next-auth/jwt";
import { NextRequest, NextResponse } from "next/server";

export async function proxy(request: NextRequest) {
  const protectedRoutes = ["/cart", "/wishlist", "/cheakout", "/allorders"];
  const myPath = request.nextUrl.pathname;
  const myToken = await getToken({
    req: request,
    secret: process.env.NEXTAUTH_SECRET,
    secureCookie: process.env.NODE_ENV === "production",
  });
  const token = myToken?.routeToken;
  if (!token && protectedRoutes.some((path)=>{myPath.startsWith(path)})){
    return NextResponse.redirect(new URL("/login",request.url))
  }
   if (token && protectedRoutes.some((path)=>{myPath.startsWith(path)})){
    return NextResponse.redirect(new URL("/",request.url))
  } 
  return NextResponse.next()
}
export const config = {
  matcher: ["/cart","/wishlist","/cheakout", "/allorders","/login","/register"]
}