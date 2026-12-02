



export enum PrimaryCategories {
    LITRARY = "جذع مشترك آداب" ,
    SCIENCE = "جذع مشترك علوم وتكنولوجيا"
}


export enum SecondaryCategories {

    // SCIENCES CATEGORIES
    MATH = "الرياضيات" ,
    SCIENCE = "العلوم التجريبية" ,
    TECHNIC = "تقني رياضي" ,
    ECONOMIC = "تسيير واقتصاد" ,

    // LITRARY CATEGORIES
    PHILOSOPHY = "آداب فلسفة" ,
    LANGS = "اللغات"

}

export type AllCategories = PrimaryCategories | SecondaryCategories

export function getCategoriesOfStudyYear(studyYear : number){

    switch(studyYear){

        case 1 :
            return Object.values(PrimaryCategories)
            

        case 2 :
        case 3 :
            return Object.values(SecondaryCategories)

        default :
            return []
    }
}

export function getNameStudyLevel(studyYear : number){
    switch(studyYear){
        case 1 :
            return "أولى ثانوي"
        case 2 :
            return "ثانية ثانوي"
        case 3 :
            return "ثالثة ثانوي"
        default :
            return ""
    }
}

export function getNumberStudyYear(year:string){
    const index = [1 , 2 , 3].findIndex( v => year === getNameStudyLevel(v)) + 1
    console.log(index)
    return index 
}