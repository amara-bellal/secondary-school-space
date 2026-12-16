import { UserType } from "./user"



export type NotificationContent = {
  id :   string     ,
  sendedAt :   Date  ,  
  content  :   string     , 
  notifications? : Notification[],
}

export type Notification = {
  id :   string     ,
  idContent :   string     ,
  notificationContent? : NotificationContent, 
  recieverId :  string ,    
  reciever? :   UserType  ,     
  isReaded  :  boolean ,
}