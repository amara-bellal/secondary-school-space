"use client"

import { downloadFile } from "../_lib/files_functions";
import { FileStudyType } from "@/lib/types/file";
import Link from "next/link";
import { BiDownload, BiSolidPencil } from "react-icons/bi";
import {  FaRegFilePdf } from "react-icons/fa6";
import { RxOpenInNewWindow } from "react-icons/rx";






export const FileCard = ({file}:{file:FileStudyType}) => {

    return(

        <li className="w-full  flex flex-col relative overflow-hidden gap-3 rounded-md bg-white p-3 shadow-sm hover:scale-102 hover:ring-4  ring-green-600  transition-all duration-200">

            <div  className="absolute bg-green-700 top-0 right-0 rotate-45 w-30 h-10  translate-x-1/2  -translate-y-1/2" />

            <h3 className="whitespace-nowrap  text-[1.2rem] flex items-center gap-3">
                <FaRegFilePdf/>
                <span>{file.name}</span>
            </h3>
            <div className="grid grid-cols-3 gap-x-2 *:text-lg  *:text-white *:gap-2  *:p-1.5 *:rounded-sm *:w-full ">

                <Link className="bg-blue-600 hover:bg-blue-500 center" href={"/" + file.path} target="_blank">
                    <RxOpenInNewWindow/>
                    فتح
                </Link>

                <button className="bg-green-700  hover:bg-green-600 center" onClick={
                    async () => {

                        const {success} = await downloadFile(file.path , file.name);

                    }
                }>
                    <BiDownload/>
                    تحميل
                </button>

                <button className="bg-red-600 hover:bg-red-500 center" onClick={
                    () => {

                    }
                }>
                    <BiSolidPencil/>
                    تعديل
                </button>
                
            </div>
        </li>

    );

}