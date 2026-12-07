"use server"

import fs from "fs/promises"


export async function createFile(file:File , path:string ){

    try{
        const bytes = await file.bytes()
        const buf = await Buffer.from(bytes)


        const pathlist = path.split("/")
        const name = pathlist.pop()
        path = pathlist.join("/") + "/"
        if(pathlist.length > 0) path = "/" + path 
        
        await fs.mkdir(process.cwd() + "/public" + path , {recursive : true} )

        await fs.writeFile(process.cwd() + "/public" + path + name , buf)
        
        return {success : true}
    }
    catch{
        return {success : false}
    }
}



