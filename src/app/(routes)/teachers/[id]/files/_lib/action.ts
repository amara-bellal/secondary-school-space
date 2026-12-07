"use server"


import { createFileinDB } from "@/db/files/file"
import { getUserById } from "@/db/user/user"
import { getNumberStudyYear } from "@/lib/enums/categories"
import { ModulesType } from "@/lib/enums/module"
import { DateToString } from "@/lib/functions/date"
import { createFile } from "@/lib/functions/files"
import { getPayloadData } from "@/lib/functions/jwt_token"
import { generateRandomString } from "@/lib/functions/string"
import { FileStudyType } from "@/lib/types/file"
import { PayloadTokenType } from "@/lib/types/user"
import { error } from "console"




export async function addFile(state:any , dataForm:FormData){

    state = {}
    try{
        const {id} = await getPayloadData() as PayloadTokenType
        
        const owner = await getUserById(id)
        if(!owner) return {error : true}
        
        const file = dataForm.get("file") as File
        if(file.size === 0) state = { ...state , file : true}
        
        const name = (dataForm.get("name") as string).trim()
        if(!name) state =  { ...state , name : true}
        
        const nature = dataForm.get("nature") as string
        if(!nature) state =  { ...state , nature : true}
        
        const studyYear = getNumberStudyYear(dataForm.get("studyYear") as string)
        if(studyYear <= 0) state =  { ...state , year : true}
        
        const categories = dataForm.get("categories") as string
        if(categories === "" && !state.year) state =  { ...state , categories : true}
        
        const format = file.name.split(".").at(-1)

        if(format?.toLocaleLowerCase() !== "pdf") state = { ...state , file : true}
        
        
        if(Object.values(state).length > 0) return state 



        const path = `storage/studyfiles/${id}/${generateRandomString(20)}-${name}.${format}`

        const {success} = await createFile(file , path)

        if(!success) return {error : true}

        const newFile:FileStudyType = {
            name ,
            categories ,
            path ,
            nature ,
            module : owner.module as ModulesType ,
            studyYear ,
            teacherId : id,
        }

        //console.log(newFile)

        const {success : fileCreated} = await createFileinDB(newFile)
        if(!fileCreated) return {error : true}

        return {success : true}
        
    }catch{
        return { error : true};
    }
}