
"use client"

import { useActionState } from "react";
import Form from "next/form"
import Link from "next/link";
import { ErrorMessage } from "../../_components/error_message";
import { PasswordInput } from "../../_components/password_input";
import { InputField } from "../../_components/input_field";
import { login } from "../_server_action/login";

export type LoginError = {
    email? : boolean ,
    password? : boolean ,
    notFound? : boolean ,
}


export const LoginForm = () => {

    const [state , actionForm , isPending] = useActionState( login , {})
    


    return(
        <div className="center min-h-screen p-5">
            <div className="p-0  bg-white overflow-hidden w-full md:w-110 flex flex-col rounded-xl shadow-[0_3px_5px_#0005]">

                <div className="center w-full h-28 bg-radial from-green-700 to-green-900 text-[2rem] text-white font-bold">
                    تسجيل الدخول
                </div>

                <Form action={actionForm} className="max-w-full flex flex-col items-start gap-2 w-full p-3  ">

                    {
                        state.notFound && <ErrorMessage message={"البريد الاكتروني أو كلمة المرور خاطئة"} />
                    }

                    <label htmlFor="email" className="mt-1">البريد الالكتروني</label>

                    <InputField name="email" type="email" />

                    {
                        state.email && <ErrorMessage message={"رجاء أدخل بريدا الكترونيا صالحا"} />
                    }
                    
                    <label htmlFor="password" className="mt-1">كلمة المرور</label>
                    
                    <PasswordInput />

                    {
                        state.password && <ErrorMessage message={"رجاء أدخل كلمة المرور"} />
                    }

                    <button type="submit" disabled={isPending} className="[direction:rtl] px-6 py-3 disabled:opacity-80 bg-radial from-green-700 hover:not-disabled:from-green-600 to-green-900 text-white rounded-md self-center mt-8">
                         {isPending ? "انتظر ..." : "تسجيل الدخول"} 
                    </button>

                </Form>

                <div className="w-full px-10 my-6  flex items-center">
                    <hr className="grow border-gray-400" />
                    <h6 className="px-10">
                        أو
                    </h6>
                    <hr className="grow border-gray-400" />
                </div>

                <div className="text-right px-5 py-2 mb-6">
                    <label>
                        ليس لدي حساب : <Link href={"/register"} className="text-green-800 hover:underline underline-offset-6">إنشاء حساب</Link>
                    </label>
                    
                </div>
            </div>
        </div>
    );
}