

import { Metadata } from "next";
import { LoginForm } from "./_components/loginForm";


export const metadata:Metadata = {
    title : "تسجيل الدخول" ,

}



export default function LoginPage(){
    return(

        <LoginForm />

    );
}
