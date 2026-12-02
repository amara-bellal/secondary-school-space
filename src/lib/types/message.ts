import { ChatGroupType } from "./chat_group"



export type MessageType = {
  id : string   ,
  content : string ,
  createdAt  : Date  ,
  groupId : string  ,
  group?   : ChatGroupType  ,
  senderId  : string ,
}