

import { Metadata } from "next";
import { RegisterForm } from "./_components/registerForm";


export const metadata:Metadata = {
    title : "إنشاء حساب" ,

}



export default function RegisterPage(){
    return(

        <RegisterForm />

    );
}
