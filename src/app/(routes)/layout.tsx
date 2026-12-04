import { getPayloadData } from "@/lib/functions/jwt_token";
import { NavBar, NavLink } from "./_components/navbar";
import { UserRole } from "@/lib/types/user";



export default async function rootLayout(
    {children}:{children:React.ReactNode}
){
    
    const payload = await getPayloadData()
    const isAuth = payload !== null ;
    const otherLinks:NavLink[] = [];

    if(payload?.role === UserRole.STUDENT){
        otherLinks.push({name : "فضاء التلميذ" , path : `/students/${payload.id}`});
    }
    if(payload?.role === UserRole.TEACHER){
        otherLinks.push({name : "فضاء الأستاذ" , path : `/teachers/${payload.id}`});
    }
    if(payload?.role === UserRole.ADMIN){
        otherLinks.push({name : "فضاء الإدارة" , path : `/admin`});
    }

    return(
        <div className="flex flex-col h-full w-full">
            <NavBar isSignin ={isAuth} otherLinks={otherLinks}/>
            <div className="w-full grow">
                {children}
            </div>
        </div>
    );
}