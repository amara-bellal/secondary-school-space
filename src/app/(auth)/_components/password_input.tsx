
"use client"

import { useState } from "react";
import { InputField } from "./input_field";
import { IoEye, IoEyeOff } from "react-icons/io5";

export const PasswordInput = ({name = "password" , value , setValue} : {name? : string , value?:string  , setValue? : (v:string) => void}) => {
    
    const [showPassword , setShow] = useState<boolean>(false) ;
    
    return(
        <div className="w-full relative">
            <InputField name={name} value={value} setValue={setValue}   type={ showPassword ? "text" : "password"} />
            <button type="button" onClick={() => setShow(!showPassword)} className="absolute right-2 top-1/2 -translate-y-1/2 text-[1rem]">
                {showPassword ? <IoEyeOff className="text-[1.5rem] text-green-800"/> : <IoEye className="text-[1.5rem] text-green-800"/>}
                
            </button>
        </div>
    )
}