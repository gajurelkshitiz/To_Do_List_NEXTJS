import { NextRequest, NextResponse } from "next/server";
// If you want to use the PrismaClient, import and instantiate it like this:
import { PrismaClient } from "../../../../generated/prisma"
const prisma = new PrismaClient();

export async function POST(req: NextRequest) { 
    const {username, password} = await req.json();

    if(!username || !password) {
        return NextResponse.json({ message: "Please provide both username and password"}, { status:401 });
    }

    try{
        await prisma.user.create({data:{username, password}})
    } catch(error){
        console.log('Error while inserting data.')
    }

    return NextResponse.json({
        message: `New User: ${username} created.`
    })
}