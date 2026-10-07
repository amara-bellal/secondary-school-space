"use server";

import { jwtVerify, SignJWT , errors} from "jose"
import { PayloadTokenType } from "../types/user"
import { cookies } from "next/headers";



const secretAccessTokenKey = new TextEncoder().encode(process.env.SECRET_TOKEN_ACCESS as string)
const secretRefreshTokenKey = new TextEncoder().encode(process.env.SECRET_TOKEN_REFRESH as string)



export async function createAccessToken(payload:PayloadTokenType){

    const token = await new SignJWT(payload)
            .setProtectedHeader({alg : "HS256"})
            .setIssuedAt()
            .setExpirationTime("15m")
            .sign(secretAccessTokenKey) ;

    return token ;
}


export async function createRefreshToken(payload:PayloadTokenType){

    const token = await new SignJWT(payload)
            .setProtectedHeader({alg : "HS384"})
            .setIssuedAt()
            .setExpirationTime("5d")
            .sign(secretRefreshTokenKey) ;

    return token ;
}

export async function getPayloadFromAccessToken(token:string){

    try{
        const {payload} = await jwtVerify(token , secretAccessTokenKey) ;

        return payload as PayloadTokenType
    }catch(e){
        if(e instanceof errors.JWTExpired) return null
        return {broken : true}
    }

}



export async function getPayloadFromRefreshToken(token:string){

    try{
        const {payload} = await jwtVerify(token , secretRefreshTokenKey) ;

        return payload as PayloadTokenType
    }catch{
        return null
    }

}


export async function generateNewTokens(payload:PayloadTokenType){
    const accessToken = await createAccessToken(payload)
    const refreshToken = await createRefreshToken(payload)
    const cookie = await cookies()
    cookie.set("access-token" , accessToken , {
        httpOnly : true ,
        secure : process.env.NODE_ENV === "production" ,
        maxAge : 15 * 60 ,
        sameSite : "lax" ,
        path : "/" ,
    })

    cookie.set("refresh-token" , refreshToken , {
        httpOnly : true ,
        secure : process.env.NODE_ENV === "production" ,
        maxAge : 5 * 24 * 60 * 60 ,
        sameSite : "lax" ,
        path : "/" ,
    })
}


export async function getPayloadfromCookies(){

    const cookie = await cookies() 

    const accessToken = cookie.get("access-token")?.value

    if(accessToken){
        const payload = await getPayloadFromAccessToken(accessToken);
        if(payload){

            const broken = (payload as {broken:boolean}).broken
            if(broken){
                await deleteTokens()
                return null
            }

            return payload as PayloadTokenType
        } 
    }

    
    
    const refreshToken = cookie.get("refresh-token")?.value

    if(refreshToken){
        const payload = await getPayloadFromRefreshToken(refreshToken)
        if(payload) return payload as PayloadTokenType
    }

    return null
}

export async function getPayloadData(){


    const payload = await getPayloadfromCookies()

    return payload
}


export async function deleteTokens(){
    
    const cookie = await cookies() 

    cookie.delete("access-token")
    cookie.delete("refresh-token")

}