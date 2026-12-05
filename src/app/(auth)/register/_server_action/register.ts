"use server"


import { PayloadTokenType, UserRole, UserType } from "@/lib/types/user";
import { RegisterError } from "../_components/registerForm";
import { verifyPassword, verifyPhoneNumber } from "@/lib/functions/verification";
import bcrypt from "bcrypt"
import { createUser, findUserByEmail } from "@/db/user/user";
import { redirect } from "next/navigation";
import { generateNewTokens } from "@/lib/functions/jwt_token";
import { ModulesType } from "@/lib/enums/module";
import { AllCategories } from "@/lib/enums/categories";




export async function createAccount(state:RegisterError , data : FormData):Promise<RegisterError>{
    
    const error:RegisterError = {} ;


    const email = (data.get("email") as string).trim() ;
    const password = data.get("password") as string ;
    const confirmPassword = data.get("confirm-password") as string ;
    const borthDate = data.get("borth-date") as string ;
    const firstNameLatin = (data.get("firstNameLatin") as string).trim().toLocaleLowerCase() ;
    const familyNameLatin = (data.get("familyNameLatin") as string).trim().toLocaleLowerCase() ;
    const firstNameArabic = (data.get("firstNameArabic") as string).trim() ;
    const familyNameArabic = (data.get("familyNameArabic") as string).trim() ;
    const phoneNumber = (data.get("phoneNumber") as string).trim() ;
    const role = data.get("role") as UserRole ;
    const module = data.get("module") as string ;

    const studyYear = data.get("study-year") as string ;
    const category = data.get("category") as string ;
    

    if(email === "") error.email = "رجاء أدخل بريدا الكترونيا صالحا"; 
    if(firstNameLatin === "") error.firstNameLatin = true; 
    if(familyNameLatin === "") error.familyNameLatin = true; 
    if(firstNameArabic === "") error.firstNameArabic = true; 
    if(familyNameArabic === "") error.familyNameArabic = true; 

    
    
    if(phoneNumber === "" || verifyPhoneNumber(phoneNumber)) error.phoneNumber = true; 
    
    if(password === ""){
        error.password = "يرجى إدخال كلمة المرور"; 
    }else{
        const passwordError = verifyPassword(password) ;
        if(passwordError) error.password = passwordError ;
        if(!passwordError && confirmPassword !== password) error.confirmPassword = true;
    }

    if(borthDate.split("").some(c => c === "-")){
        error.borthDate = true ;
    }

    if(role === UserRole.STUDENT){
        if(studyYear === "-") error.studyYear = true; 
        else if(category === "-") error.category = true; 
    }

    if(role === UserRole.TEACHER){
        if(module === "-") error.module = true; 
    }


    
    const otherUser = await findUserByEmail(email);

    if(otherUser) error.email = "يوجد بالفعل مستخدم آخر بنفس البريد الاكتروني";
    
    
    
    if(Object.values(error).length > 0) return error ;
    
    
    const hashedPassword = await bcrypt.hash(password , 12)
    
    
    
    const user:UserType = {
        email ,
        password : hashedPassword ,
        familyNameLatin ,
        firstNameLatin ,
        familyNameArabic ,
        firstNameArabic ,
        phoneNumber ,
        role ,
        borthDate ,
    }
    
    if(role === UserRole.TEACHER){
        user.module = module as ModulesType;
    }
    
    if(role === UserRole.STUDENT){
        user.studyYear = Number(studyYear)
        user.category = category as AllCategories;
    }



    const result = await createUser(user);

    if(result.seccess && result.user){
        const payload:PayloadTokenType = result.user as PayloadTokenType ;
        await generateNewTokens(payload);
        redirect("/")
    }

    return {};
}
