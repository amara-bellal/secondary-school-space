import { FileStudyType, FileWithoutRelations } from "@/lib/types/file";
import { prisma } from "../global_prisma";






export async function createUser(file:FileStudyType){
    
    const newFile = file as FileWithoutRelations

    try{        

        const file = await prisma.file.create({
            data : {...newFile} ,
        });

        return {seccess : true , file }
    }catch{
        return {seccess : false}
    }

}