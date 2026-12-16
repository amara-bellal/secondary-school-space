"use server"


import { FileStudyType, FileWithoutRelations } from "@/lib/types/file";
import { prisma } from "../global_prisma";






export async function createFileinDB(file:FileStudyType){
    
    const newFile = file as FileWithoutRelations

    try{        

        const resfile = await prisma.file.create({
            data : {...newFile} ,
        });

        return {success : true , file : resfile }
    }catch(e){
        return {success : false}
    }

}


export async function findFileById(id:string){
    

    try{        

        const file:FileStudyType = await prisma.file.findFirst({
            where : {
                id
            } ,
        }) as FileStudyType;

        return file
    }catch{
        return null
    }

}



export async function fetchFilesByOwnerId(ownerId:string , options: Partial<Omit<FileWithoutRelations , "teacherId">> , page:number , numFiles:number ):Promise<[number, FileStudyType[]]> {
    
    try{
        const [numberFiles , files] = await Promise.all([
            prisma.file.count({
                where : {
                    teacherId : ownerId ,
                }
            }) 
            ,
            prisma.file.findMany({
                where : {
                    teacherId : ownerId ,
                    ...options
                },
                skip : numFiles * page ,
                take : numFiles ,
                orderBy : {
                    createdAt : "asc"
                }
            })
        ])
        return [numberFiles , files] as [number , FileStudyType[]]

    }
    catch{
        return [-1 , []]  as [number , FileStudyType[]]
    }

}