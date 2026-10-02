"use client"

import { deleteTokens } from "@/lib/functions/jwt_token";
import { useRouter } from "next/navigation";
import { useState } from "react";



export function LogoutButton(){

    const [disabled , setDesibled] = useState<boolean>(false)

    async function logout(){
        setDesibled(true)
        await deleteTokens();
        const router = useRouter()
        router.replace("/login")
        setDesibled(false)
    }

    return(
       <button disabled={disabled} onClick={e => logout()} className="h-full rounded-sm px-3 text-white bg-green-900 hover:bg-green-800">
            تسجيل الخروج
        </button> 
    );
}