import { getPayloadData } from "@/lib/functions/jwt_token";
import { UserRole } from "@/lib/types/user";
import { redirect } from "next/navigation"; 







export default async function StudentSidePage({params , children}:{params : Promise<{id:string}> , children : React.ReactNode}){

    const {id} = await params ;

    const {id :tokenId , role} = (await getPayloadData()) ?? {id :""}

    if(id !== tokenId || role !== UserRole.STUDENT ) redirect("/") ;

    return(
        {children}
    );


}