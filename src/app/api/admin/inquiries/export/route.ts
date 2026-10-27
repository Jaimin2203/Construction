import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { verifySessionToken } from "@/lib/auth";
import { db } from "@/lib/db";
const clean=(value:unknown)=>`"${String(value??"").replaceAll('"','""')}"`;
export async function GET(){const token=(await cookies()).get("admin_session")?.value;if(!token||!await verifySessionToken(token))return NextResponse.json({message:"Unauthorized"},{status:401});if(!process.env.DATABASE_URL)return NextResponse.json({message:"Database not configured"},{status:503});const rows=await db.inquiry.findMany({orderBy:{createdAt:"desc"}});const head=["Name","Mobile","Email","Location","Service","Project type","Budget","Area","Status","Created"];const csv=[head.map(clean).join(","),...rows.map(r=>[r.fullName,r.mobile,r.email,r.location,r.service,r.projectType,r.budget,r.constructionArea,r.status,r.createdAt.toISOString()].map(clean).join(","))].join("\r\n");return new NextResponse(csv,{headers:{"Content-Type":"text/csv; charset=utf-8","Content-Disposition":"attachment; filename=inquiries.csv"}})}

