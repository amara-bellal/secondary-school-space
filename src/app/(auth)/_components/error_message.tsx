


export const ErrorMessge = ({message} : {message : string}) => {
    return(
        <p className="text-red-600 text-[1rem] ">
            {message}
        </p>
    );
}