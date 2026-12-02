import { FcAbout } from "react-icons/fc";





export const InputField = ({type = "text" , direction = "ltr" , name , value , setValue} : {type? : string , direction? : "rtl" | "ltr" , name :string , value?:string  , setValue? : (v:string) => void}) => {
    return(
        <input id={name} name={name}  type={type} value={value} onChange={setValue !== undefined ? ((e) => setValue(e.target.value)) : undefined} className={`${direction == "rtl" ? "[direction:rtl]!" : "[direction:ltr]!"} text-start p-2 w-full bg-green-100 rounded-sm border-2 border-green-500 focus:border-2 focus:outline-none focus:border-green-700`}/>
    );
}