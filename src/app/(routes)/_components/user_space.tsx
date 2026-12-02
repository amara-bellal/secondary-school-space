import { UserRole } from "@/lib/types/user";
import { DrawerItem, DrawerItemType } from "./drawer_item";
import { BiHome } from "react-icons/bi";







export const UserSpace = ({role , id , children}:{role:UserRole , id:string , children:Readonly<React.ReactNode>}) => {

    const URL_BASE = role == UserRole.STUDENT ? `/students/${id}` : ( role == UserRole.TEACHER ? `/teachers/${id}` : `/admin`) ;


    return(

        <div className="w-full h-full relative   flex flex-row  items-stretch">
            
            <div className=" min-h-screen  self-start!  top-[1.5rem] px-1 pt-16  sticky  w-[240px] border-l-2 border-gray-200 bg-white ">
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
            
            <DrawerItem data={{title : "ساحات المكالمة" , icon : "chat" , path:`${url}/groups`}} />
                
            <DrawerItem data={{title : "فضاء شخصي" , icon : "dashboard"   }} >
                <DrawerItem data={{title : "مجموعة" , icon : "chat"   }} >
                    <DrawerItem data={{title : "محادثة" , icon : "chat" , path:`/`}} />
                    <DrawerItem data={{title : "محادثة" , icon : "chat" , path:`${url}/hello`}} />
                
                </DrawerItem>
                <DrawerItem data={{title : "ملفات" , icon : "chat"   }} >
                    <DrawerItem data={{title : "محادثة" , icon : "chat" , path:`${url}/hello`}} />
                    <DrawerItem data={{title : "محادثة" , icon : "chat" , path:`${url}/hello`}} />
                
                </DrawerItem>
            </DrawerItem>
        </>
    );
}