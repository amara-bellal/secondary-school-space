



export const Spinner = ({ color = "green-700"}:{ color?:string}) => {
    return (
        <div className={`w-7 h-7 animate-spin rounded-full border-4 border-${color} border-b-[#0000]`}>

        </div>
    );
}