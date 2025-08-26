import { NextRequest, NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { supabase } from "@/lib/supabaseclient";

export async function POST(req: NextRequest) {
    const { username, email, password } = await req.json();

    if (!username || !email || !password) {
        return NextResponse.json({error: "All fields are requied"});
    }

    const password_hash = await bcrypt.hash(password, 10);

    const { error } = await supabase.from("users").insert([{ username, email, password_hash }]);

    if (error) return NextResponse.json({ error: error.message }, { status: 500 });

    return NextResponse.json({ message: "User registered successfully" });
}