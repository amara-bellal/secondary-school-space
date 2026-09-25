"use client"

import { useRouter } from "next/navigation";



export function LoginButton(){

    const route = useRouter() ;

    return(
       <button onClick={() => route.push("/login") } className="h-full rounded-sm px-3 text-white bg-green-900 hover:bg-green-800">
            تسجيل الدخول
        </button> 
    );
}