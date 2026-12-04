"use client"


import Form from "next/form"
import { useActionState, useEffect, useState } from "react"
import { addFile } from "../_lib/action";
import { DropDownSelector } from "@/components/drop_down_selector";
import { getNameStudyLevel, getNumberStudyYear, PrimaryCategories, SecondaryCategories } from "@/lib/enums/categories";
import { FileNature, getNameNatureFile } from "@/lib/enums/files";
import { InputField } from "@/app/(auth)/_components/input_field";



export default function AddFilePage(){


    const [state , addnewFile , isPending] = useActionState(addFile , false);


    const [yearStudy , setYear] = useState<string | null>(null)
    const [nature , setNature] = useState<string | null>(null)
    const [categories , setCategories] = useState<boolean[]>([])

    useEffect(
        () => {
            categories.splice(0 ,categories.length )
            if(getNumberStudyYear(yearStudy ?? "") === 1){
                categories.fill(false , 0 , Object.values(PrimaryCategories).length - 1)
            }
            else{
                categories.fill(false , 0 , Object.values(SecondaryCategories).length - 1)
            }
        }
        , [yearStudy]
    )

    return(
        <div className="md:px-80  p-0 py-5">
        <Form action={(formdata) => {

            addnewFile(formdata);
        }} className=" p-5 flex flex-col [&>label]:font-semibold  gap-2 items-stretch border-2 border-gray-300 bg-white shadow-sm rounded-md" >
            
            <label>الملف</label>
            <input name="file" type="file" title={"das"} accept="application/pdf" required  className="border-2 border-green-800 rounded-md p-1 file:hover:cursor-pointer  file:py-3 file:ml-5  file:px-8 file:bg-radial file:from-green-600 file:hover:from-green-500 file:to-green-700 file:rounded-md file:text-white" />

            <label>اسم الملف</label>
            <InputField name="name" type="text" direction="rtl"  />

            <label>طبيعة محتوى الملف</label>
            <DropDownSelector list={Object.values(FileNature).map(e => getNameNatureFile(e as number) as string).filter(e => e !== "")}  setValue={e => setNature(e)} value={nature ?? "-"} />

            <label>السنة الدراسية</label>
            <DropDownSelector list={[1,2,3].map(e => getNameStudyLevel(e))}  setValue={e => setYear(e)} value={yearStudy ?? "-"} />

            {
                yearStudy && 
                <>
                    <label>الشعب المعنية</label>
                    <div className="grid grid-cols-[1fr] md:grid-cols-[1fr_1fr] gap-x-4 gap-y-1 ">
                        {
                            (getNumberStudyYear(yearStudy) === 1 ?
                            Object.values(PrimaryCategories) : Object.values(SecondaryCategories)).map( (c , index) => {
                                return(
                                    <div key={`${c}`} className="flex gap-2">
                                        <input key={`${c}`} type="checkbox" checked={categories[index]} onChange={    
                                            e => { 
                                                    categories[index] = e.target.value === "true";  
                                                    setCategories(categories)
                                                }
                                            }  className=""  />
                                        <label>{c}</label>
                                    </div>
                                );
                            })


                        }
                    </div>
                </>
            }

            <button type="submit" className="my-6 self-center py-2 px-8 bg-radial from-green-600 hover:from-green-500 to-green-700 rounded-md text-white">
                إضافة
            </button>

        </Form>
        </div>

    );

}