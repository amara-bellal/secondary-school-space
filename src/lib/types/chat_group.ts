import { AllCategories } from "../enums/categories"
import { ModulesType } from "../enums/module"
import { MessageType } from "./message"
import { UserType } from "./user"




export type ChatGroupType = {
  id  :  string   ,
  password  : string  ,
  name  : string ,
  messages? : MessageType[] ,
  creatorId : string  ,
  creator? :  UserType  ,
  studyYear  : number ,    
  category   : AllCategories
  module  : ModulesType ,
}