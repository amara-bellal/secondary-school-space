"use client"

import { RefObject, useEffect } from "react";





export function useClickOutBox<T extends Element>(
    ref : RefObject<T | null> ,
    callback : () => void 
){

    const handleClick = (e:MouseEvent) => {
        if(!ref.current?.contains(e.target as T)){
            callback();
        }
        else{
            console.log("inside click !");
        }
    }


    useEffect(
        () => {
            document.addEventListener("click" , handleClick);
        }
        , []
    )




}