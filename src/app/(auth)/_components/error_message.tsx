


export const ErrorMessage = ({message} : {message : string}) => {
    return(
        <p className="text-red-700 text-[1rem] ">
            {message}
        </p>
    );
}