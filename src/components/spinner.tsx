"use client"

import { Ref } from "react";




export function  Spinner({ size = 35, color = "green-700" , ref}:{size?:number , color?:string , ref?:Ref<HTMLDivElement>}){
    
    
    return (
        <div  style={{width : `${size}px` , height : `${size}px`}} className={` animate-spin rounded-full border-4 border-${color} border-b-[#0000]`} ref={ref} />

    );
}