import { NextRequest, NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import crypto from "crypto";
import { supabase } from "@/lib/supabaseclient";

export async function POST(req: NextRequest) {
    const { email, password } = await req.json();

    if (!email || !password) return NextResponse.json({ error: "All fields required"}, { status: 400 });

    const { data, error } = await supabase.from("users").select("*").eq("email", email).single();

    if (error || !data) return NextResponse.json({ error: "Invalid credentials " }, { status: 401 });

    const isValid = await bcrypt.compare(password, data.password_hash);
    if (!isValid) return NextResponse.json({ error: "Invalid credentials" }, { status:401 });

    const token = crypto.randomBytes(32).toString('hex');

    const OneHourInSeconds = 60*60;
    const expiresAt = new Date(Date.now() + OneHourInSeconds * 1000).toISOString();


    const { error: sessionError } = await supabase.from("sessions").insert({
        user_id: data.id,
        token: token,
        expires_at: expiresAt,
    });

    if (sessionError) {
        console.log("Session creation error:", sessionError);
        return NextResponse.json({ error: "Failed to create session" }, { status: 500 });
    }


    const res = NextResponse.json({ message: "Login Successful" });
    res.cookies.set({
        name: "token",
        value: token,
        httpOnly: true,
        path: "/",
        maxAge: OneHourInSeconds,
    });

    return res;
}