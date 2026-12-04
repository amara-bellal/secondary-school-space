

export enum FileNature {
    COUR = 0 ,
    TEST = 1 ,
    EXAM = 2 ,
    CC = 3 ,
    SERIE = 4 ,
    SUMMARY = 5 ,
}


export function getNameNatureFile(nature : number){
    switch(nature){
        case 0 :
            return "درس"
        case 1:
            return "فرض"
        case 2 :
            return "اختبار"
        case 3 :
            return "تقويم"
        case 4 :
            return "سلسلة تمارين"
        case 5 :
            return "ملخص"
        default :
            return  ""
    }
}

export function getNumberNatureFile(nature:string){
    const index = Object.values(FileNature).find( v => nature === getNameNatureFile(v as  number))  
    return index 
}