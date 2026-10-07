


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
    module? : string ,
    numberAbsences? : number , 
}


export type PayloadTokenType = {
    id  :string ,         
    email:string ,
    firstNameArabic :string ,
    familyNameArabic :string ,
    role  :UserRole ,          
}