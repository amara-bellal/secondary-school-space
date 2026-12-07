import { getPayloadData } from "@/lib/functions/jwt_token";
import { UserRole } from "@/lib/types/user";
import { redirect } from "next/navigation"; 
import { UserSpace } from "../../_components/user_space";
import { ClientContext } from "@/components/context";







export default async function TeacherSidePage({params , children}:{params : Promise<{id:string}> , children : React.ReactNode}){

    const {id} = await params ;

    const {id :tokenId , role} = (await getPayloadData()) ?? {id :""}

    if(id !== tokenId || role !== UserRole.TEACHER ) redirect("/") ;

    return(
        <ClientContext id={id}>
            <UserSpace role={role} id={id}>
                {children}
            </UserSpace>
        </ClientContext>
    );


}