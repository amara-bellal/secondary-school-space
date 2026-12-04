



export const Spinner = ({size = 6}:{size?:number}) => {
    return (
        <div className={`w-${size} h-${size} animate-spin border-2 border-green-700 border-b-[#0000]`}>

        </div>
    );
}