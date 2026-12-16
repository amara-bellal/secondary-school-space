"use client"


import Form from "next/form"
import { useActionState, useEffect, useState } from "react"
import { addFile } from "../_lib/action";
import { DropDownSelector } from "@/components/drop_down_selector";
import { AllCategories, getCategoriesOfStudyYear, getNameStudyLevel, getNumberStudyYear, PrimaryCategories, SecondaryCategories } from "@/lib/enums/categories";
import { FileNature, getNameNatureFile } from "@/lib/enums/files";
import { InputField } from "@/app/(auth)/_components/input_field";
import { ErrorMessage } from "@/app/(auth)/_components/error_message";
import { Spinner } from "@/components/spinner";
import { ViewPortMessage } from "@/components/viewport_message";



export default function AddFilePage(){


    const [state , addnewFile , isPending] = useActionState(addFile , {});


    const [yearStudy , setYear] = useState<string | null>(null)
    const [name , setName] = useState<string >("")
    const [nature , setNature] = useState<string | null>(null)
    const [categories , setCategories] = useState<boolean[]>([])


    const updateCategories = () => {
            const newCategories = [...categories]
            newCategories.splice(0 ,newCategories.length )
            if(getNumberStudyYear(yearStudy ?? "") === 1){
                for(let i = 0 ; i < Object.values(PrimaryCategories).length ; i++)    newCategories.push(false)
            }
            else if(getNumberStudyYear(yearStudy ?? "") > 1){
                for(let i = 0 ; i < Object.values(SecondaryCategories).length ; i++)    newCategories.push(false)
            }
            
            setCategories(categories => [...newCategories])
        }

    useEffect(
        updateCategories
        , [yearStudy]
    )

    console.log("error : " , state?.error)
    
    return(
        <div className="center  p-5 py-12">

            {
                state?.error && <ViewPortMessage key={"error"} degree={"critical"}  message={"حدث خطأ ما أثناء الحفظ ، أعد المحاولة"} />
            }

            {
                state?.success && <ViewPortMessage key={"success"} degree={"success"} message={"تم حفظ الملف بنجاح"} />
            }

        <Form action={(formdata) => {
            let categorieslist:AllCategories[] = []
            
            if(yearStudy) for(let index = 0 ; index < categories.length ; index ++){
                const e:boolean = categories[index]
                if(e) categorieslist.push(getCategoriesOfStudyYear(getNumberStudyYear(yearStudy))[index]);
            }

            formdata.set("categories" , categorieslist.join("-"));
            if(yearStudy) formdata.set("studyYear" , yearStudy)
            if(nature) formdata.set("nature" , nature)

            addnewFile(formdata);
            updateCategories()
            
            
        }} className=" p-5 flex flex-col [&>label]:font-semibold  gap-2 items-stretch w-140 w-max-full border-2 border-gray-300 bg-white shadow-sm rounded-md" >
            
            
            <label >الملف</label>
            <input  name="file" type="file" contextMenu={"sdsa"} accept="application/pdf"  className="border-2 border-green-800 rounded-md p-1 file:hover:cursor-pointer  file:py-3 file:ml-5  file:px-8 file:bg-radial file:from-green-600 file:hover:from-green-500 file:to-green-700 file:rounded-md file:text-white" />
            {state?.file && <ErrorMessage message="ارفع الملف المراد نشره بصيغة pdf"/>}

            <label htmlFor="name">اسم الملف</label>
            <InputField name="name" type="text" value={name} direction="rtl"  setValue={(v) => setName(v)} />
            {state?.name && <ErrorMessage message="ادخل اسم الملف"/>}

            <label>طبيعة محتوى الملف</label>
            <DropDownSelector list={Object.values(FileNature).map(e => getNameNatureFile(e as number) as string).filter(e => e !== "")}  setValue={e => setNature(e)} value={nature ?? "-"} />
            {state?.nature && <ErrorMessage message="اختر طبيعة محتوى الملف"/>}

            <label>السنة الدراسية</label>
            <DropDownSelector list={[1,2,3].map(e => getNameStudyLevel(e))}  setValue={e => setYear(e)} value={yearStudy ?? "-"} />
            {state?.year && <ErrorMessage message="اختر السنة الدراسية"/>}

            {
                yearStudy && 
                <>
                    <label>الشعب المعنية</label>
                    <div key={"categories"} className="grid grid-cols-[1fr] md:grid-cols-[1fr_1fr] gap-x-4 gap-y-1 ">
                        {
                            (getNumberStudyYear(yearStudy) === 1 ?
                            Object.values(PrimaryCategories) : Object.values(SecondaryCategories)).map( (c , index) => {
                                const checked:boolean = categories.length > index && categories[index]
                                return(
                                    <div key={`1${c}${yearStudy}`}  className="flex gap-2">
                                        <input key={`2${c}${yearStudy}`} id={`2${c}${yearStudy}`} type="checkbox" checked={checked} onChange={    
                                            (e) => { 
                                                    categories[index] = e.target.checked;  
                                                    setCategories(categories => [...categories])
                                                }
                                            }  className=" bg-green-500 rounded-md size-6  border-2 checked:border-green-500 border-gray-600 cursor-pointer text-white"  />
                                        <label htmlFor={`2${c}${yearStudy}`}>{c}</label>
                                    </div>
                                );
                            })


                        }
                    </div>
                    {state?.categories && <ErrorMessage message="اختر شعبة واحدة على الأقل"/>}
                </>
            }

            <button type="submit" disabled={isPending} className="my-6 self-center center h-10 w-26  px-8 bg-radial from-green-600 hover:from-green-500 to-green-700 rounded-md text-white">
                { isPending ? <Spinner size={25} color="white"/> : "إضافة"}
            </button>


        </Form>
        </div>

    );

}