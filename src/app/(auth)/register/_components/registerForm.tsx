
"use client"

import { useActionState, useState } from "react";
import Form from "next/form"
import Link from "next/link";
import { ErrorMessge } from "../../_components/error_message";
import { PasswordInput } from "../../_components/password_input";
import { InputField } from "../../_components/input_field";
import { DropDawnSelector } from "../../_components/drop_down_selector";
import { getListDays, months } from "@/lib/types/months";

type RegisterError = {
    email? : boolean ,
    password? : string ,
    confirPassword? : boolean
    firstNameLatin? : boolean ,
    familyNameLatin? : boolean ,
    firstNameArabic? : boolean ,
    familyNameArabic? : boolean ,
    phoneNumber? : boolean 
}


type BornDate = {
    day : number ,
    month : months ,
    year : number
}

const date = new Date() ;

const years = ():number[] => {
    const lastYear = date.getFullYear() ;
    const years = [] ;
    for(let offset = 0 ; offset < 40 ; offset ++){
        years.push(lastYear - offset) ;
    }

    return years
}


function action(state:RegisterError , form:FormData):RegisterError{
    return {
        confirPassword : true ,
        password : "جرب كلمة معقدة" ,
        familyNameArabic : true
    };
}



export const RegisterForm = () => {

    const [state , actionForm , isPending] = useActionState<RegisterError>((s) => new Promise((res) => setTimeout(() => {
        res({
        confirPassword : true ,
        password : "جرب كلمة معقدة" ,
        familyNameArabic : true
    })
    }, 2000)) , {})
    
    const [bornDate , setBornDate] = useState<BornDate>({day : date.getDate() , month : Object.values(months)[date.getMonth()] , year : date.getFullYear() })

    return(
        <div className="center min-h-screen p-5">
            <div className="p-0  bg-white overflow-hidden w-full md:w-160 flex flex-col rounded-xl shadow-[0_3px_5px_#0005]">

                <div className="center w-full h-28 bg-radial from-green-700 to-green-900 text-[2rem] text-white font-bold">
                    إنشاء حساب
                </div>

                <Form action={actionForm} className="max-w-full flex flex-col items-end gap-2 w-full p-3  ">

                   
                   <div className="grid grid-cols-1 md:grid-cols-2 [direction:rtl]  w-full items-start gap-x-1 gap-y-2 ">
                        
                        <div className="flex flex-col gap-1 ">
                            
                            <label htmlFor="firstNameLatin" >الاسم (بالأحرف اللاتينية)</label>
                            
                            <InputField name="firstNameLatin" />

                            {
                                state.firstNameLatin && <ErrorMessge message={"رجاء أدخل اسمك بالأحرف اللاتينية"} />
                            }
                        </div>

                        <div className="flex flex-col gap-1 ">
                            
                            <label htmlFor="familyNameLatin" >اللقب (بالأحرف اللاتينية)</label>
                            
                            <InputField name="familyNameLatin" />

                            {
                                state.familyNameLatin && <ErrorMessge message={"رجاء أدخل لقبك بالأحرف اللاتينية"} />
                            }
                        </div>

                        <div className="md:grow flex flex-col gap-1 ">
                            
                            <label htmlFor="firstNameArabic" >الاسم (بالأحرف العربية)</label>
                            
                            <InputField name="firstNameArabic" direction="rtl" />

                            {
                                state.firstNameArabic && <ErrorMessge message={"رجاء أدخل اسمك بالأحرف العربية"} />
                            }
                        </div>

                        <div className="md:grow flex flex-col gap-1 ">
                            
                            <label htmlFor="familyNameArabic" >اللقب (بالأحرف العربية)</label>
                            
                            <InputField name="familyNameArabic" direction="rtl" />

                            {
                                state.familyNameArabic && <ErrorMessge message={"رجاء أدخل لقبك بالأحرف العربية"} />
                            }
                        </div>

                        <div className="flex flex-col gap-1 ">
                            
                            <label htmlFor="phoneNumber" >رقم هاتف الأب/الأم/الكفيل</label>
                            
                            <InputField name="phoneNumber" />

                            {
                                state.phoneNumber && <ErrorMessge message={"رجاء أدخل رقم هاتف صالح"} />
                            }
                        </div>

                        <div className="flex flex-col gap-1 col-start-1 md:col-span-2">
                            <label htmlFor="borth-date" >تاريخ الميلاد</label>
                            <div className="grid grid-cols-3 gap-x-2">
                                <DropDawnSelector value={bornDate.day} setValue={(v) => {setBornDate({...bornDate , day : v})}} list={getListDays(bornDate.month , bornDate.year)}  />
                                <DropDawnSelector value={bornDate.month} setValue={(v) => {setBornDate({...bornDate , month : v})}} list={Object.values(months)}  />
                                <DropDawnSelector value={bornDate.year} setValue={(v) => {setBornDate({...bornDate , year : v})}} list={years()}  />
                            </div>

                           
                        </div>

                        <div className="col-start-1 md:col-span-2"></div>

                        <div className="col-start-1 md:col-span-2 flex flex-col gap-1 ">
                            <label htmlFor="email" className="mt-8">البريد الالكتروني</label>

                            <InputField name="email" type="email" />
                            
                            {
                                state.email && <ErrorMessge message={"رجاء أدخل بريدا الكترونيا صالحا"} />
                            }
                        </div>
                    
                        <div className="flex flex-col gap-1 ">
                            
                            <label htmlFor="password" >كلمة المرور</label>
                            
                            <PasswordInput />

                            {
                                state.password && <ErrorMessge message={state.password} />
                            }
                        </div>

                        <div className="flex flex-col gap-1 ">

                            <label htmlFor="confirm-password" >تأكيد كلمة المرور</label>

                            <PasswordInput name="confirm-password" />

                            {
                                state.confirPassword && <ErrorMessge message={"كلمة المرور غير مطابقة"} />
                            }
                        
                        </div>


                    </div>


                    <button type="submit" disabled={isPending} className="px-6 py-3 disabled:opacity-80 bg-radial from-green-700 hover:not-disabled:from-green-600 to-green-900 text-white rounded-md self-center mt-8">
                        إنشاء الحساب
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
                        لدي حساب بالفعل : <Link href={"/login"} className="text-green-800 hover:underline underline-offset-6">تسجيل الدخول</Link>
                    </label>
                    
                </div>
            </div>
        </div>
    );
}