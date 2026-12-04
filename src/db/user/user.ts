"use server"

import { UserRole, UserType, UserWithoutRelationsType } from "@/lib/types/user"
import {prisma} from "../global_prisma"


export async function createUser(user:UserType){
    
    const newUser = user as UserWithoutRelationsType;

    try{        

        const user = await prisma.user.create({
            data : {...newUser} ,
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
        return null ;
    }
}


export async function getUserById(id:string){

    try{
        const user = prisma.user.findFirst({
            where : {
                id
            }
        })

        return user
    }
    catch{
        return null
    }
}


export async function countNumberUsersWithRole(role:UserRole){
    return prisma.user.count({
        where : {
            role
        }
    })
}