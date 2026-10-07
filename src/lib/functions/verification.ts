

function isInRangeChars(char:string , start:string , end:string):boolean{
    return start.charCodeAt(0) <= char.charCodeAt(0) && char.charCodeAt(0) <= end.charCodeAt(0) ; 
}    




export function verifyPassword(password:string): string | undefined{


    if(password.length < 8 || password.length > 32) return "كلمة المرور يجب أن تكون مكونة من 8 إلى 32 حرف فقط" ;
    
    const chars = password.split("");

    const numUpcaseChars = chars.filter( char => isInRangeChars(char , "A" , "Z")).length ;
    if(numUpcaseChars === 0) return "كلمة المرور يجب أن تتضمن أحرف كبيرة";

    
    const numLowcaseChars = chars.filter( char => isInRangeChars(char , "a" , "z")).length ;
    if(numLowcaseChars === 0) return "كلمة المرور يجب أن تتضمن أحرف صغيرة";
    
    
    const numDigits = chars.filter( char => isInRangeChars(char , "0" , "9")).length ;
    if(numDigits === 0) return "كلمة المرور يجب أن تتضمن أرقام";

    const isNoAsciiCodeExist = chars.filter( char => char.charCodeAt(0) > 255).length > 0 ;
    if(isNoAsciiCodeExist) return "كلمة المرور يجب أن تحوي فقط حروف ASCII";

}


export function verifyPhoneNumber(phoneNumber:string):boolean | undefined{
    return phoneNumber.split("").find( digit => !isInRangeChars(digit , "0" , "9")) !== undefined || phoneNumber.length !== 10 ; 
}