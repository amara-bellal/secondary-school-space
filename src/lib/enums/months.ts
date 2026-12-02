


export enum months {
    jan = "جانفي" ,
    fiv = "فيفري" ,
    mar = "مارس" ,
    avl = "أفريل" ,
    may = "ماي" ,
    jun = "جوان" ,
    jul = "جويلية" ,
    agt = "أوت" ,
    sep = "سبتمبر" ,
    oct = "أكتوبر" ,
    nov = "نوفمبر" ,
    dec = "ديسمبر" ,
}


export const getListDays = (month: string , year:number):number[] => {

    const generateListNumbers = (end:number) => {
        const list = [] ;
        for(let i = 1 ; i <= end ; i++){
            list.push(i);
        }
        return list ;
    }
    
    const part1 = [months.jan , months.mar , months.may , months.jul , months.agt , months.oct , months.dec]
    const part2 = [months.avl , months.jun , months.sep , months. nov]

    if(part1.some( v => v == month)){
        return generateListNumbers(31) ;
    }

    if(part2.some( v => v == month)){
        return generateListNumbers(30) ;
    }

    if(month === months.fiv){
        return generateListNumbers(year % 4 == 0 ? 29 : 28) ;
    }

    return generateListNumbers(30) ;
}