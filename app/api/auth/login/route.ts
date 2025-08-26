import { NextRequest, NextResponse } from "next/server";

// import { LoginResponse } from "../../../page";

export async function POST(req: NextRequest, res:NextResponse): Promise<NextResponse> {
    const { username, password } = await req.json();

    console.log(username, password);

    return NextResponse.json({
        message: `Username is: ${username}, password is: ${password}`
    })
}