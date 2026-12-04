"use server"


import { getUserById } from "@/db/user/user"
import { getNumberStudyYear } from "@/lib/enums/categories"
import { ModulesType } from "@/lib/enums/module"
import { DateToString } from "@/lib/functions/date"
import { getPayloadData } from "@/lib/functions/jwt_token"
import { FileStudyType } from "@/lib/types/file"
import { PayloadTokenType } from "@/lib/types/user"




export async function addFile(state:boolean , dataForm:FormData){

    const {id} = await getPayloadData() as PayloadTokenType
    const owner = await getUserById(id)
    if(!owner) return true

    const file = dataForm.get("file") as File
    if(!file) return true
    const name = dataForm.get("name") as string
    if(!name) return true
    const nature = dataForm.get("nature") as string
    if(!nature) return true
    const categories = dataForm.get("categories") as string
    if(categories == "") return true
    const studyYear = getNumberStudyYear(dataForm.get("studyYear") as string)
    if(studyYear <= 0) return true
    





    const path = ""



    const newFile:FileStudyType = {
        name ,
        categories ,
        path ,
        nature ,
        module : owner.module as ModulesType ,
        studyYear ,
        teacherId : id,
    }


    return false
}