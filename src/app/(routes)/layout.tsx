import { NavBar } from "./_components/navbar";



export default function rootLayout(
    {children}:{children:React.ReactNode}
){

    const isAuth = false ;

    return(
        <div className="flex flex-col h-full w-full">
            <NavBar isSignin ={isAuth} />

            {children}

        </div>
    );
}