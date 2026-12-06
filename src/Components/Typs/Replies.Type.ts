export interface ReplyCommentCreator {
  _id: string;
  name: string;
  username: string;
  photo: string;
  followersCount: number;
}

export interface RepliesComment {
  _id: string;
  id: string;
  content: string;
  image?: string;           
  commentCreator: ReplyCommentCreator;
  post: string;            
  parentComment?: string;   
  isReply: boolean;
  likes: string[];          
  likesCount: number;
  createdAt: string;       
}