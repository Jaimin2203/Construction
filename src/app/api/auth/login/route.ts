import { compare } from "bcryptjs";
import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { createSessionToken } from "@/lib/auth";
import { z } from "zod";
const schema=z.object({email:z.string().email(),password:z.string().min(8)});
export async function POST(request:Request){try{if(!process.env.DATABASE_URL)return NextResponse.json({message:"Database is not configured."},{status:503});const parsed=schema.safeParse(await request.json());if(!parsed.success)return NextResponse.json({message:"Invalid login details."},{status:400});const user=await db.adminUser.findUnique({where:{email:parsed.data.email}});if(!user||!user.isActive||!await compare(parsed.data.password,user.passwordHash))return NextResponse.json({message:"Email or password is incorrect."},{status:401});const response=NextResponse.json({ok:true});response.cookies.set("admin_session",await createSessionToken({id:user.id,email:user.email,role:user.role}),{httpOnly:true,secure:process.env.NODE_ENV==="production",sameSite:"lax",path:"/",maxAge:60*60*8});return response}catch(error){console.error(error);return NextResponse.json({message:"Login failed."},{status:500})}}

