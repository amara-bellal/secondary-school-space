import { AllCategories } from "../enums/categories"
import { ModulesType } from "../enums/module"
import { ChatGroupType } from "./chat_group"
import { FileStudyType } from "./file"



export enum UserRole {
    STUDENT = "تلميذ" ,
    TEACHER = "أستاذ",
    ADMIN   = "مدير",
}


export type UserType = {
    id?  :string ,         
    email:string ,           
    password   :string ,     
    firstNameLatin :string , 
    familyNameLatin :string ,
    firstNameArabic :string ,
    familyNameArabic :string ,
    phoneNumber :string ,    
    borthDate :string ,      
    role  :UserRole ,          
    module? : ModulesType ,
    numberAbsences? : number , 
    studyYear?  : number  ,
    category? :  AllCategories  ,
    files?  :   FileStudyType[] ,
    notifications? :  Notification[]  ,
    groups?    :    ChatGroupType[]  ,
}

export type UserWithoutRelationsType = Omit<UserType , "files" | "notifications" | "groups">


export type PayloadTokenType = {
    id  :string ,         
    email:string ,
    firstNameArabic :string ,
    familyNameArabic :string ,
    role  :UserRole ,          
}