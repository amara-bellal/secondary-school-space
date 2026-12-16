
"use client"

import { useClickOutBox } from "@/lib/hooks/click_outbox";
import { useRef, useState } from "react";
import { BsArrowDown } from "react-icons/bs";
import { IoIosArrowDown } from "react-icons/io";


export const DropDownSelector = (
    {
        value ,
        list ,
        setValue ,
    }:{
        value : string | number ,
        list : (string | number)[],
        setValue : (value:any) => void
    }
) => {

    const [hide , setHide] = useState<boolean>(true) ;

    if(!list.some( v => v === value) && value !== "-") setValue(list[list.length - 1])
    
    //if(list.length === 0) setHide(true) ;
    const ref = useRef<HTMLDivElement>(null);
    useClickOutBox<HTMLDivElement>(ref , () => setHide(true))


    const hide_box = () => {
        if(list.length === 0) setHide(true) ;
        else setHide(!hide)
    } 

    return(
        <div ref={ref} onClick={() => hide_box()} className={`relative p-2 w-full text-center bg-green-100 rounded-sm border-2 border-green-500 focus:border-2 focus:outline-none focus:border-green-700`} >
            {value}
            <div onClick={() => hide_box()} className="absolute left-5 top-1/2 p-1.5 transition-colors -translate-1/2 hover:bg-[#0608] active:bg-[#060a] rounded-full">
                <IoIosArrowDown  color="#050"  />
            </div>
            <div className={`${hide ? "opacity-0 h-0" : ""} absolute  transition-all duration-0  bg-white min-w-20 max-h-64 left-0 -bottom-2 z-10 shadow-[0_3px_5px_#0005] translate-y-full rounded-md overflow-x-hidden [direction:ltr] overflow-y-auto p-0  `}>

                {
                    list.map((option) => 
                        <div key={option} onClick={() =>{ setHide(true); setValue(option);}} className="py-2 px-2 w-full hover:bg-[#0608]">
                            {option}
                        </div>
                    )
                }

            </div>
        </div>
    );


}