"use server"


import { findUserByEmail } from "@/db/user_account/user";
import bcrypt from "bcrypt" ;
import { LoginError } from "../_components/loginForm";
import { PayloadTokenType } from "@/lib/types/user";
import { generateNewTokens } from "@/lib/functions/jwt_token";
import { redirect } from "next/navigation";





async function isLoginSeccessfully(email:string , password :string){


    const user = await findUserByEmail(email) ;

    if(user){
        const userExist = await bcrypt.compare(password , user.password)
        if( userExist ){
            return user
        }
    }

    return null ;

}



export async function login(preError:LoginError , data:FormData){
    
    const error:LoginError = {} ;

    const [email , password] = [data.get("email") , data.get("password")] as string[]

    if(email === "") error.email = true ;
    if(password === "") error.password = true ;

    if(Object.keys(error).length > 0) return error ;

    const userExist = await isLoginSeccessfully(email , password);

    error.notFound = !userExist ;

    if(userExist){

        const payload:PayloadTokenType = userExist as PayloadTokenType ;
        await generateNewTokens(payload);
        redirect("/")

    }

    return error ;

}