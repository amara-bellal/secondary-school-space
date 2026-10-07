"use client"

import { deleteTokens } from "@/lib/functions/jwt_token";
import { useRouter } from "next/navigation";
import { useState } from "react";



export function LogoutButton(){

    const [disabled , setDesibled] = useState<boolean>(false)
    const router = useRouter()

    const logout = async () => {
        setDesibled(true)
        await deleteTokens();
        router.refresh()
        setDesibled(false)
    }

    return(
       <button disabled={disabled} onClick={e => logout()} className="h-full rounded-sm px-3 text-white bg-red-900 hover:bg-red-800">
            تسجيل الخروج
        </button> 
    );
}