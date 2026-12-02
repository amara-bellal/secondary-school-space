"use client"

import { useRouter } from "next/navigation";
import React, { useMemo, useState } from "react";
import { BiChat, BiSolidDashboard } from "react-icons/bi";


export type IconType = "dashboard" | "home" | "tasks" | "chat" | "profile"


export type DrawerItemType = {
    icon : IconType ,
    title : string ,
    path? : string ,
}



export const DrawerItem = ({data , children}:{data:DrawerItemType , children?:React.ReactNode}) => {

    const router = useRouter();

    const id = `${data.icon}${data.title}`

    return(
        <div className="w-full flex flex-col gap-1">
            <div className="p-1 gap-2 flex flex-row items-center w-full rounded-sm hover:cursor-pointer  hover:bg-green-300" onClick={
                e => {
                    if(data.path) {
                        
                        router.push(data.path!);
                    }
                    else{
                        document.getElementById(id)?.classList.toggle("h-0");
                        console.log("toggle")
                    }
                }
            }>
                <div className="flex justify-center items-center rounded-md bg-green-500 text-white p-1">
                    <Icon icon={data.icon}/>
                </div>
                <label className=" hover:cursor-pointer font-bold text-[0.9rem]">{data.title}</label>
            </div>

            <div id={id} className={`w-full overflow-hidden h-0 transition-all duration-300 flex flex-col  pr-5`}>
                {children}
            </div>

        </div>
    );

}







const Icon = ({icon}:{icon:IconType}) => {
    switch(icon){
        case "chat" :
            return <BiChat />
        case "dashboard" :
            return <BiSolidDashboard />



        default :
            return null
    }
}