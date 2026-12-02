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
  sendedAt :   Date  ,  
  recieverId :  string ,    
  reciever? :   UserType  ,     
  content  :   string     , 
  isReaded  :  boolean ,
}