"use client"

import { UserRole } from "@/lib/types/user";
import { DrawerItem, DrawerItemType } from "./drawer_item";
import { BiHome } from "react-icons/bi";
import { useRef } from "react";
import { useClickOutBox } from "@/lib/hooks/click_outbox";







export const UserSpace = ({role , id , children}:{role:UserRole , id:string , children:Readonly<React.ReactNode>}) => {

    const URL_BASE = role == UserRole.STUDENT ? `/students/${id}` : ( role == UserRole.TEACHER ? `/teachers/${id}` : `/admin`) ;

    return(

        <div  className="w-full h-full relative   flex flex-row  items-stretch">
            
            <div className=" min-h-screen  self-start!  top-[1.5rem] px-1 pt-16  sticky max-w-11/12 w-[240px] border-l-2 border-gray-200 bg-white ">
                {role == UserRole.STUDENT ? null : ( role == UserRole.TEACHER ? <TeacherDrawer url={URL_BASE}/> : null)}
            </div>
            
            <div className="grow h-full">
                {children}
            </div>

        </div>

    );

}




export const TeacherDrawer = ({url}:{url:string}) => {
    return(
        <>
            <DrawerItem data={{title : "لوحة التحكم" , icon : "dashboard" , path : `${url}`}} />
            
            <DrawerItem data={{title : "الملف الشخصي" , icon : "profile" , path : `${url}/profile`  }} />
            
                
            <DrawerItem data={{title : "فضاء العمل" , icon : "job"   }} >
                <DrawerItem data={{title : "استعمال الزمن" , icon : "clock"  , path:`${url}/mark` }} />
                <DrawerItem data={{title : "تسجيل الغيابات" , icon : "mark"  , path:`${url}/student-absence` }} />
                <DrawerItem data={{title : "تقييم التلميذ" , icon : "note"  , path:`${url}/mark` }} />
            </DrawerItem>
                    
            <DrawerItem data={{title : "دعم التلميذ" , icon : "support"   }} >
                <DrawerItem data={{title : "ساحة المحادثات" , icon : "chat" , path:`${url}/groups`}} />
                <DrawerItem data={{title : "ساحة الملفات" , icon : "file" , path:`${url}/files`}} />        
            </DrawerItem>
        </>
    );
}