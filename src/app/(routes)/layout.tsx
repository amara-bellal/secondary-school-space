import { getPayloadData } from "@/lib/functions/jwt_token";
import { NavBar } from "./_components/navbar";



export default async function rootLayout(
    {children}:{children:React.ReactNode}
){
    
    const payload = await getPayloadData()
    const isAuth = payload !== null ;

    return(
        <div className="flex flex-col h-full w-full">
            <NavBar isSignin ={isAuth} />

            {children}

        </div>
    );
}