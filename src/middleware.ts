
import { NextRequest, NextResponse } from "next/server";
import { generateNewTokens, getPayloadData } from "./lib/functions/jwt_token";




export default async function middleware(req:NextRequest){

    const path = req.nextUrl.pathname ;

    const payload = await getPayloadData() ;

    if(payload){
        generateNewTokens(payload)
    }

    
    if(path.startsWith("/login") || path.startsWith("/register")){
        if(payload) return NextResponse.redirect(new URL( "/" , req.url)) 
    }
    else if(!payload) return NextResponse.redirect(new URL( "/login" , req.url))
        
    
}


export const config = {
    matcher : ["/login" , "/register"  , "/teacher/:path*" ]

}