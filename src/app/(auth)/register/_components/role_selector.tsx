import { UserRole } from "@/lib/types/user";




export const RoleSelector = (
    {role , selectedRole , setRole}:
    {role:UserRole , selectedRole:UserRole , setRole: (role:UserRole) => void}
) => {

    return(
        <div id={role} 
            className={`rounded-md center h-full w-full text-[2rem] hover:cursor-pointer ${role === selectedRole ? "bg-radial from-green-800 to-green-900 border-0 text-white" : "bg-none border-green-900 border-2 text-green-900"}`} 
            onClick={() => setRole(role)}
        >
            {role}
        </div>
    );

}