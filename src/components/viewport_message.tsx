"use client"

import { BiInfoCircle, BiXCircle } from "react-icons/bi";
import { PiXCircle } from "react-icons/pi";
import style from "./styles/animations.module.css"
import { useRef } from "react";
import { FaRegCheckCircle } from "react-icons/fa";

type DegreeMessageType = "success" | "info" | "critical" ;


const colorMessage: Map<DegreeMessageType , string> = new Map<DegreeMessageType , string>([
    ["success" , "#191"] ,
    ["info" , "#c73"] ,
    ["critical" , "#d11"]
])



export const ViewPortMessage = ({degree , message}:{degree : DegreeMessageType , message : string }) => {

    const color:string = colorMessage.get(degree)!;


    const hide = () => {
        console.log("i will removed")
        ref.current?.remove()  //.classList.add("hidden")
        console.log("you can't see this message")
    }

    const ref = useRef<HTMLDivElement>(null);

   // ref.current?.addEventListener("animationend" , )

    return (
        <div ref={ref} onAnimationEnd={hide}   className={`w-80 h-25 bg-white fixed rounded-lg bottom-5 left-8 flex justify-between items-center px-5 text-lg shadow-[0_0_5px_#0005]  border-r-4  ${style["yiewport-message"]}`} style={{color : color , borderRightColor : color}}>

            {message}

            {
                degree == "critical" ? <BiXCircle size={80} color="#d11"/> : (
                    degree == "success" ? <FaRegCheckCircle size={55} color="#1c1"/> : <BiInfoCircle size={55} color="#c73"/>
                )
            }
        </div>
    );
}