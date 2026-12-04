

const acode = "a".charCodeAt(0)
const Acode = "A".charCodeAt(0)
const zcode = "z".charCodeAt(0)
const Zcode = "Z".charCodeAt(0)

export function generateRandomString(size:number){

    let s:string = "";

    for(let i = 0 ; i < size ; i++){
        const upcase = Math.random() > 0.5
        const offset = upcase ? Acode : acode
        const c = String.fromCharCode(Math.floor(Math.random() * (Zcode - Acode + 1)) + offset)
        s += c
    }

    return s;

}