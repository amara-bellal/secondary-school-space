"use client"

import { useEffect, useState } from "react";
import { FileStudyType } from "../types/file";
import { useInView } from "react-intersection-observer";



export function useInfiniteScroll<T>(fetch: (page:number , numElems:number) => Promise<[num:number , elems:T[]]> , numberElemInPage:number){

    const [allFetched , setAll] = useState<boolean>(false)
    const [loading , setLoading] = useState<boolean>(false)
    const [error , setError] = useState<boolean>(false)
    const [elements , setElements] = useState<T[]>([])
    const [page , setPage] = useState<number>(0) 
    const {ref , inView } = useInView();

    useEffect(
        () => {
            if(loading || !inView || allFetched) return;
            const update = async () => {
                setLoading(true)
                const [num , elems] = await fetch(page , numberElemInPage);
                setError(num === -1);
                setElements([...elements , ...elems]);
                setAll(num !== -1 && num <= (page+1)*numberElemInPage )
                setPage(page+1)
                
                setLoading(false)

            }
            
            update();
        }
        , [inView]
    )

    return {elements , ref , allFetched , loading , error , refresh : () => setError(false)}

}