import { NextRequest, NextResponse } from "next/server";
import { verifySessionToken } from "@/lib/auth";
export async function proxy(request:NextRequest){if(request.nextUrl.pathname==="/admin/login")return NextResponse.next();const token=request.cookies.get("admin_session")?.value;if(!token||!await verifySessionToken(token)){const url=request.nextUrl.clone();url.pathname="/admin/login";url.searchParams.set("next",request.nextUrl.pathname);return NextResponse.redirect(url)}return NextResponse.next()}
export const config={matcher:["/admin/:path*"]};

