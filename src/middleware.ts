import { MiddlewareConfig, NextRequest, NextResponse } from "next/server";




export default function middleware(req:NextRequest){
    console.log("middleware in " , req.nextUrl.pathname )
    return NextResponse.next() ;
}


export const config = {
    matcher : ["/login" , "/register" , "/"]

}