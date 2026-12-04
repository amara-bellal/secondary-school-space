import { FileStudyType } from "@/lib/types/file";






export const FileCard = (file:FileStudyType) => {

    return(

        <div className="w-full h-80 p-2 rounded-sm flex flex-col gap-1">
            <h3>{file.name}</h3>
            <div className="flex gap-1">

                <button className="rounded-sm center text-white text-lg  bg-blue-400" onClick={
                    () => {

                    }
                }>
                    فتح
                </button>

                <button className="rounded-sm center text-white text-lg  bg-green-700" onClick={
                    () => {

                    }
                }>
                    تحميل
                </button>

                <button className="rounded-sm center text-white text-lg  bg-red-600" onClick={
                    () => {

                    }
                }>
                    حذف
                </button>
                
            </div>
        </div>

    );

}