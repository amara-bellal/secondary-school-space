"use client"

import { FileStudyType } from "@/lib/types/file";
import { useState } from "react";
import { useInView } from "react-intersection-observer";






export default function FilesViewPage(){

    const [allFetched , setAll] = useState<boolean>(false)
    const [files , setFiles] = useState<FileStudyType[]>([])
    const [wave , setWave] = useState<number>(0) 
    const {ref:spinner , inView } = useInView();



}