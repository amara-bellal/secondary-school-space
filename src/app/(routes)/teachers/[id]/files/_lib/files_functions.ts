"use client"

export async function downloadFile(path:string , name:string):Promise<{success:boolean}>{

    if(!path.startsWith("/") && !path.startsWith("\\")) path = "/" + path

    try{
        
        const res = await fetch( path)
        console.log("hi")
        const blob = await res.blob()
        
        const url = URL.createObjectURL(blob)
        
        const a = document.createElement("a")
        a.href = url
        a.download = name 
        a.click()
        a.remove()

        return {success : true}
    }catch{
        return {success : false}
    }

}