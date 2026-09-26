import { MiddlewareConfig, NextRequest, NextResponse } from "next/server";




export default function middleware(req:NextRequest){
    const url = req.nextUrl.pathname ;
    console.log("middleware in " , url )
    return NextResponse.next() ;
}


export const config = {
    matcher : ["/login" , "/register" , "/"]

}