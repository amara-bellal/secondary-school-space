
"use client"

import { useActionState, useState } from "react";
import Form from "next/form"
import Link from "next/link";
import { ErrorMessge } from "../../_componets/error_message";

type LoginError = {
    email? : boolean ,
    password? : boolean ,
    notFound? : boolean ,
}


export const LoginForm = () => {

    const [state , actionForm , isPending] = useActionState<LoginError>((s) => new Promise((res) => setTimeout(() => {
        res({})
    }, 2000)) , {})
    
    const [showPassword , setShow] = useState<boolean>(false) ;


    return(
        <div className="center min-h-screen p-5">
            <div className="p-0  bg-white overflow-hidden w-full md:w-110 flex flex-col rounded-xl shadow-[0_3px_5px_#0005]">

                <div className="center w-full h-28 bg-radial from-green-700 to-green-900 text-[2rem] text-white font-bold">
                    تسجيل الدخول
                </div>

                <Form action={actionForm} className="max-w-full flex flex-col items-end gap-2 w-full p-3  ">

                    {
                        state.notFound && <ErrorMessge message={"البريد الاكتروني أو كلمة المرور خاطئة"} />
                    }

                    <label htmlFor="email" className="mt-1">البريد الالكتروني</label>
                    <input id="email" name="email"  type="email"  className="p-2 w-full bg-green-100 rounded-sm border-2 border-green-500 focus:border-2 focus:outline-none focus:border-green-700"/>

                    {
                        state.email && <ErrorMessge message={"رجاء أدخل بريدا الكترونيا صالحا"} />
                    }
                    
                    <label htmlFor="password" className="mt-1">كلمة المرور</label>
                    
                    <div className="w-full relative">
                        <input id="password" name="password"   type={ showPassword ? "text" : "password"} className="p-2 w-full bg-green-100 rounded-sm border-2 border-green-500 focus:border-2 focus:outline-none focus:border-green-700"/>
                        <button type="button" onClick={() => setShow(!showPassword)} className="absolute right-2 top-1/2 -translate-y-1/2 text-[1rem]">
                            {showPassword ? "إخفاء" : "إظهار"}
                        </button>
                    </div>

                    {
                        state.password && <ErrorMessge message={"رجاء أدخل كلمة المرور"} />
                    }

                    <button type="submit" disabled={isPending} className="px-6 py-3 disabled:opacity-80 bg-radial from-green-700 hover:not-disabled:from-green-600 to-green-900 text-white rounded-md self-center mt-8">
                        تسجيل الدخول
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