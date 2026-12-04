import { AllCategories, PrimaryCategories } from "../enums/categories"
import { ModulesType } from "../enums/module"
import { UserType } from "./user"




export type FileStudyType = {
  id?  : string   ,
  createdAt?  :  Date  ,
  name :  string ,
  path  : string  ,
  teacherId :  string  ,
  teacher? : UserType   ,
  nature  : string ,
  studyYear :  number ,
  categories :  string  ,
  module :  ModulesType ,
}


export type FileWithoutRelations = Omit<FileStudyType , "teacher">