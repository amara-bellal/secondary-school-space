import { UserRole } from "@/lib/types/user";
import { RoleSelector } from "./role_selector";





export const ListRolesSelector = (
    {roles , selectedRole , setRole}:
    {roles:UserRole[] , selectedRole:UserRole , setRole: (role:UserRole) => void}
) => {
    return(
    <>
        {
            roles.map( (role , index) => <RoleSelector key={`${index}-${role}`} role={role} selectedRole={selectedRole} setRole={setRole} />)
        }
    </>
    );
}