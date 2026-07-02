import {NextResponse} from "next/server";

export async function POST(request: Request) {
    let data= await request.json();
    data.name="shubam"
    console.log(data);
    return NextResponse.json({ success : true , data });
}