
"use client"

import { useState } from "react";
import { InputField } from "./input_field";

export const PasswordInput = ({name = "password"} : {name? : string}) => {
    
    const [showPassword , setShow] = useState<boolean>(false) ;
    
    return(
        <div className="w-full relative">
            <InputField name={name}   type={ showPassword ? "text" : "password"} />
            <button type="button" onClick={() => setShow(!showPassword)} className="absolute right-2 top-1/2 -translate-y-1/2 text-[1rem]">
                {showPassword ? "إخفاء" : "إظهار"}
            </button>
        </div>
    )
}