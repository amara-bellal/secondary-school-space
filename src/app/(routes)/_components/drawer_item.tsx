"use client"

import { usePathname, useRouter } from "next/navigation";
import React, { useMemo, useState } from "react";
import { BiChat, BiLeftArrow, BiSolidDashboard, BiSupport } from "react-icons/bi";
import { CgProfile } from "react-icons/cg";
import { FaTasks } from "react-icons/fa";
import { FaAngleLeft, FaMarker, FaRegClock } from "react-icons/fa6";
import { HiMiniHome } from "react-icons/hi2";
import { LuFileText } from "react-icons/lu";
import { MdOutlineBarChart, MdWork } from "react-icons/md";
import { TbFileStar } from "react-icons/tb";


export type IconType = "dashboard" | "home" | "tasks" | "chat" | "profile" | "job" | "clock" | "mark" | "support"
                        | "file" | "note"


export type DrawerItemType = {
    icon : IconType ,
    title : string ,
    path? : string ,
}



export const DrawerItem = ({data , children}:{data:DrawerItemType , children?:React.ReactNode}) => {

    const router = useRouter();
    const path = usePathname();

    const id = `${data.icon}${data.title}`

    return(
        <div className="w-full flex flex-col gap-1">
            <div className={`p-1 gap-2 relative flex flex-row items-center w-full rounded-sm hover:cursor-pointer ${path === data.path && "bg-green-200"}  hover:bg-green-300`} onClick={
                e => {
                    if(data.path) {
                        
                        router.push(data.path!);
                    }
                    else{
                        document.getElementById(id)?.classList.toggle("h-0");
                        document.getElementById(`${id}arrow`)?.classList.toggle("-rotate-90");
                    }
                }
            }>
                <div className="flex justify-center items-center rounded-md bg-green-500 text-white p-1">
                    <Icon icon={data.icon}/>
                </div>
                <label className=" hover:cursor-pointer font-semibold text-[0.9rem]">{data.title}</label>


                { !data.path &&  <FaAngleLeft id={`${id}arrow`} className="text-gray-700 transition-all duration-200 absolute top-1/2 -translate-y-1/2 left-3" />}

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
            return <MdOutlineBarChart />
        case "profile" :
            return <CgProfile/>
        case "file" :
            return <LuFileText/>
        case "clock" :
            return <FaRegClock/>
        case "home" : 
            return <HiMiniHome />
        case "job" : 
            return <MdWork/>
        case "mark" :
            return <FaMarker/>
        case "note" :
            return <TbFileStar/>
        case "support" :
            return <BiSupport/>
        case "tasks" :
            return <FaTasks/>


        default :
            return null
    }
}