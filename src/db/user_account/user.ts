"use server"

import { UserRole, UserType } from "@/lib/types/user"
import {prisma} from "../global_prisma"


export async function createUser(newUser:UserType){
    
    try{

        

        const user = await prisma.user.create({
            data : {...newUser}
        });

        return {seccess : true , user }
    }catch{
        return {seccess : false}
    }

}



export async function findUserByEmail(email: string){
    
    const user = await prisma.user.findFirst({
        where : {
            email 
        }
    })

    if(user){
        const {email , password} = user ;
        return user ;
    }
    else{
        return undefined ;
    }
}


export async function countNumberUsersWithRole(role:UserRole){
    return prisma.user.count({
        where : {
            role
        }
    })
}