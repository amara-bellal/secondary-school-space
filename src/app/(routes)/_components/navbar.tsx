import style from "../_style/style.module.css"
import Link from "next/link";
import { LoginButton } from "./login_button";
import { LogoutButton } from "./logout_button";
import { getPayloadData } from "@/lib/functions/jwt_token";



type NavLink = {
    name : string ,
    path : string
}



export const NavBar = ({ isSignin  , otherLinks = []} : { isSignin: boolean , otherLinks? :NavLink[]}) => {
    
    

    const links:NavLink[] = [
        {name : "الصفحة الرئيسية"  , path : "/"} ,
        {name : "أحداث" , path:"/"} ,
        {name : "دروس"  , path : "/"} ,
        {name : "ملخصات"  , path : "/"} ,
        {name : "حول"  , path : "/"} ,
        ...otherLinks
    ]

    return(
        <nav className={`sticky z-1 px-2  top-0 h-[3rem] shadow-black shadow-md w-full flex flex-row-reverse justify-between ${style.navBar}`}>
            <Link href={"/"} className="py-1 px-2 h-full">
                <img  
                    src={"/images/logo/primary_logo.png"}
                    alt="logo"
                    className="block h-full rounded-sm"
                />
            </Link>

            <div className="h-full flex flex-row-reverse">
                {links.map((link , index) => (
                    <Link key={index} href={link.path} className="block px-3 py-2.5 h-full text-white hover:bg-[#fff2] transition-colors transform-border hover:border-b-2 hover:border-b-white">
                        {link.name}
                    </Link>) 
                )}
            </div>

            <div className="h-full px-2 py-1.5 ">
                { isSignin ? <LogoutButton/> : <LoginButton />}
            </div>
        </nav>
    );

}