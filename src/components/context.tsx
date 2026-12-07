"use client"

import { createContext } from "react"



export const ContextID = createContext<{id:string}>({id:""});

export function ClientContext({id , children}:{id:string , children: Readonly<React.ReactNode>}){
    

    return(
        <ContextID.Provider value={{id}}>
            {children}
        </ContextID.Provider>
    );
}