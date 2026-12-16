"use client"


import { FileStudyType } from "@/lib/types/file";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useContext } from "react";
import { VscNewFile } from "react-icons/vsc";
import { FileCard } from "./_components/file_card";
import { Spinner } from "@/components/spinner";
import { useInfiniteScroll } from "@/lib/hooks/infinite_scroll";
import { fetchFilesByOwnerId } from "@/db/files/file";
import { ContextID } from "@/components/context";
import { PiPlusCircle } from "react-icons/pi";





export default function FilesViewPage(){

    const {id} = useContext<{id:string}>(ContextID);
    const {elements : files , ref , allFetched , error , refresh} = useInfiniteScroll<FileStudyType>(fetchFilesByOwnerId.bind(null , id , {}) , 12)

    
    const path = usePathname()



    return(
        <div className="w-full p-8 items-center flex flex-col gap-5">
            <div className="rounded-lg p-2 w-full h-25 flex justify-between items-center border-4 border-dashed border-green-700" >
                <h2 className="font-bold text-4xl pr-10 text-green-800">
                    سـاحـة مـلفاتـي
                </h2>

                <Link href={`${path}/add`} className="h-full px-8 flex gap-3 items-center rounded-md text-white text-[1.2rem] bg-radial from-green-600 hover:from-green-500 to-green-700">
                    <span>إضافة ملف جديد</span>
                    <VscNewFile size={25}/>
                </Link>

            </div>
            
            {
                files.length > 0 &&

                <ul className="w-full grid  md:grid-cols-2 *:h-30  gap-x-2 gap-y-2 ">
                    <Link href={"files/add"} className="center border-4 border-green-700 text-6xl font-extrabold text-green-700 rounded-lg border-dashed hover:border-green-600 hover:text-green-600">
                        <PiPlusCircle/>
                    </Link>
                    {
                        files.map(
                            file => <FileCard key={file.id} file={file} />
                        )
                    }
                </ul>
            }

            {allFetched || (error && null) ||  <Spinner size={55} ref={ref} />}
            

        </div>
    );

    



}