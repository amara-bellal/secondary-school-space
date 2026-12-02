
"use client"

import {  useActionState, useState } from "react";
import Form from "next/form"
import Link from "next/link";
import { ErrorMessage } from "../../_components/error_message";
import { PasswordInput } from "../../_components/password_input";
import { InputField } from "../../_components/input_field";
import { DropDownSelector } from "../../_components/drop_down_selector";
import { getListDays, months } from "@/lib/enums/months";
import { createAccount } from "../_server_action/register";
import { ListRolesSelector } from "./list_roles_selcetor";
import { UserRole } from "@/lib/types/user";
import { ModulesType } from "@/lib/enums/module";
import { AllCategories, getCategoriesOfStudyYear, getNameStudyLevel, getNumberStudyYear } from "@/lib/enums/categories";

export type RegisterError = {
    email? : string ,
    password? : string ,
    confirmPassword? : boolean
    firstNameLatin? : boolean ,
    familyNameLatin? : boolean ,
    firstNameArabic? : boolean ,
    familyNameArabic? : boolean ,
    phoneNumber? : boolean ,
    borthDate? : boolean ,
    module? : boolean ,
    studyYear? : boolean ,
    category? : boolean ,
}

type UserDataForm = {
    email:string ,           
    password   :string ,
    confirmPassword : string  ,  
    firstNameLatin :string , 
    familyNameLatin :string ,
    firstNameArabic :string ,
    familyNameArabic :string ,
    phoneNumber :string ,    
}


type BornDate = {
    day : number | "-" ,
    month : months | "-" ,
    year : number | "-"
}

const date = new Date() ;

const years = ():number[] => {
    const lastYear = date.getFullYear() ;
    const _years = [] ;
    for(let offset = 0 ; offset < 100 ; offset ++){
        _years.push(lastYear - offset) ;
    }

    return _years
}


const initState:RegisterError = {} ; 


export const RegisterForm = () => {

    const [state , actionForm , isPending] = useActionState( createAccount , initState)
    
    const [user , setUser] = useState<UserDataForm>({
        email:"" ,           
        password   :"" ,
        confirmPassword : ""  ,   
        firstNameLatin :"" , 
        familyNameLatin :"" ,
        firstNameArabic :"" ,
        familyNameArabic :"" ,
        phoneNumber :"" ,
    });

    const [bornDate , setBornDate] = useState<BornDate>({day : "-" , month : "-" , year : "-" })
    const [role , setRole] = useState<UserRole>(UserRole.STUDENT) ;
    const [module , setModule] = useState<ModulesType | "-">("-") ;
    const [category , setCategory] = useState<AllCategories | "-">("-")
    const [studyYear , setStudyYear] = useState<string>("-")

    return(
        <div className="center min-h-screen px-1 py-5">
            <div className="p-0  bg-white overflow-hidden max-w-full w-[640px] flex flex-col rounded-xl shadow-[0_3px_5px_#0005]">

                <div className="center w-full h-28 bg-radial from-green-700 to-green-900 text-[2rem] text-white font-bold">
                    إنشاء حساب
                </div>

                <Form action={(data:FormData) => {
                    data.set("borth-date" , `${bornDate.day} ${bornDate.month} ${bornDate.year}`);
                    data.set("role" , role);
                    data.set("module" , module);
                    data.set("category" , category);
                    data.set("study-year" , studyYear );
                    actionForm(data);
                }} className="max-w-full flex flex-col items-end gap-2 w-full p-3  "  >

                   
                   <div className="grid grid-cols-1 md:grid-cols-2 [direction:rtl]  w-full items-start gap-x-1 gap-y-2 ">
                        
                        <div className="grid grid-cols-2 h-20 col-start-1 -col-end-1 w-full gap-2 ">
                            
                            <ListRolesSelector roles={[UserRole.STUDENT , UserRole.TEACHER]} selectedRole={role} setRole={setRole} />
                        </div>

                        <div className="col-start-1 -col-end-1 h-6" />

                        <div className="flex flex-col gap-1 ">
                            
                            <label htmlFor="firstNameLatin" >الاسم (بالأحرف اللاتينية)</label>
                            
                            <InputField name="firstNameLatin" value={user.firstNameLatin} setValue={(value) => setUser((curUser) => {return({...curUser , firstNameLatin :value})})} />

                            {
                                state.firstNameLatin && <ErrorMessage message={"رجاء أدخل اسمك بالأحرف اللاتينية"} />
                            }
                        </div>

                        <div className="flex flex-col gap-1 ">
                            
                            <label htmlFor="familyNameLatin" >اللقب (بالأحرف اللاتينية)</label>
                            
                            <InputField name="familyNameLatin" value={user.familyNameLatin} setValue={(value) => setUser((curUser) => {return({...curUser , familyNameLatin :value})})} />

                            {
                                state.familyNameLatin && <ErrorMessage message={"رجاء أدخل لقبك بالأحرف اللاتينية"} />
                            }
                        </div>

                        <div className="md:grow flex flex-col gap-1 ">
                            
                            <label htmlFor="firstNameArabic" >الاسم (بالأحرف العربية)</label>
                            
                            <InputField name="firstNameArabic" direction="rtl" value={user.firstNameArabic} setValue={(value) => setUser((curUser) => {return({...curUser , firstNameArabic :value})})} />

                            {
                                state.firstNameArabic && <ErrorMessage message={"رجاء أدخل اسمك بالأحرف العربية"} />
                            }
                        </div>

                        <div className="md:grow flex flex-col gap-1 ">
                            
                            <label htmlFor="familyNameArabic" >اللقب (بالأحرف العربية)</label>
                            
                            <InputField name="familyNameArabic" direction="rtl"  value={user.familyNameArabic} setValue={(value) => setUser((curUser) => {return({...curUser , familyNameArabic :value})})} />

                            {
                                state.familyNameArabic && <ErrorMessage message={"رجاء أدخل لقبك بالأحرف العربية"} />
                            }
                        </div>

                        <div className="flex flex-col gap-1 ">
                            
                            <label htmlFor="phoneNumber" >{role === UserRole.STUDENT ? "رقم هاتف الأب/الأم/الكفيل" : "رقم الهاتف"}</label>
                            
                            <InputField name="phoneNumber"  value={user.phoneNumber} setValue={(value) => setUser((curUser) => {return({...curUser , phoneNumber :value})})} />

                            {
                                state.phoneNumber && <ErrorMessage message={"رجاء أدخل رقم هاتف صالح"} />
                            }
                        </div>

                        {
                            role === UserRole.TEACHER  &&

                            <div className="flex flex-col gap-1 ">
                                
                                <label htmlFor="module" >مادة التدريس</label>
                                
                                <DropDownSelector list={Object.values(ModulesType)}  value={module} setValue={(v) => setModule(v)} />

                                {
                                    state.module && <ErrorMessage message={"رجاء أدخل مادة التدريس"} />
                                }
                            </div>
                        }

                        {
                            role === UserRole.STUDENT  &&
                            <>
                                <div className="flex flex-col gap-1 ">
                                    
                                    <label htmlFor="study-year" >المستوى الدراسي</label>
                                    
                                    <DropDownSelector list={[1 , 2 , 3].map(v => getNameStudyLevel(v))}  value={studyYear} setValue={(v) => setStudyYear(v)} />

                                    {
                                        state.studyYear && <ErrorMessage message={"رجاء أدخل مستواك الدراسي"} />
                                    }
                                </div>
                                
                                {

                                    (studyYear !== "-" ) &&

                                    <div className="flex flex-col gap-1 ">
                                        
                                        <label htmlFor="module" >الشعبة</label>
                                        
                                        <DropDownSelector list={getCategoriesOfStudyYear(getNumberStudyYear(studyYear))}  value={category} setValue={(v) => setCategory(v)} />

                                        {
                                            state.category && <ErrorMessage message={"رجاء أدخل شعبتك"} />
                                        }
                                    </div>
                                }
                            </>
                        }


                        <div className="flex flex-col gap-1 col-start-1 -col-end-1">
                            <label htmlFor="borth-date" >تاريخ الميلاد</label>
                            <div className="grid grid-cols-3 gap-x-2">
                                <DropDownSelector value={bornDate.day} setValue={(v) => {setBornDate({...bornDate , day : v})}} list={getListDays(bornDate.month , bornDate.year === "-" ? date.getFullYear() : bornDate.year)}  />
                                <DropDownSelector value={bornDate.month} setValue={(v) => {setBornDate({...bornDate , month : v})}} list={Object.values(months)}  />
                                <DropDownSelector value={bornDate.year} setValue={(v) => {setBornDate({...bornDate , year : v})}} list={years()}  />
                            </div>

                            {
                                state.borthDate && <ErrorMessage message={"رجاء أدخل تاريخ ميلادك الكامل"} />
                            }
                           
                        </div>

                        <div className="col-start-1 -col-end-1"></div>

                        <div className="col-start-1 -col-end-1 flex flex-col gap-1 ">
                            <label htmlFor="email" className="mt-8">البريد الالكتروني</label>

                            <InputField name="email" type="email"  value={user.email} setValue={(value) => setUser((curUser) => {return({...curUser , email :value})})} />
                            
                            {
                                state.email && <ErrorMessage message={state.email} />
                            }
                        </div>
                    
                        <div className="flex flex-col gap-1 ">
                            
                            <label htmlFor="password" >كلمة المرور</label>
                            
                            <PasswordInput  value={user.password} setValue={(value) => setUser((curUser) => {return({...curUser , password :value})})} />

                            {
                                state.password && <ErrorMessage message={state.password} />
                            }
                        </div>

                        <div className="flex flex-col gap-1 ">

                            <label htmlFor="confirm-password" >تأكيد كلمة المرور</label>

                            <PasswordInput name="confirm-password"  value={user.confirmPassword} setValue={(value) => setUser((curUser) => {return({...curUser , confirmPassword :value})})} />

                            {
                                state.confirmPassword && <ErrorMessage message={"كلمة المرور غير مطابقة"} />
                            }
                        
                        </div>


                    </div>


                    <button type="submit" disabled={isPending} className="px-6 py-3 disabled:opacity-80 bg-radial from-green-700 hover:not-disabled:from-green-600 to-green-900 text-white rounded-md self-center mt-8">
                        {isPending ? "انتظر ..." : "إنشاء الحساب"}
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