
export interface User {
  id: string;
  name: string;
  avatar: string;
  isMe?: boolean;
}

export interface Message {
  id: string;
  senderId: string;
  senderName: string;
  text: string;
  timestamp: number;
  type: 'text' | 'file';
  fileUrl?: string;
  fileName?: string;
}

export interface WhiteboardStroke {
  points: { x: number; y: number }[];
  color: string;
  width: number;
}

export enum RoomView {
  GALLERY = 'GALLERY',
  WHITEBOARD = 'WHITEBOARD',
  SCREENSHARE = 'SCREENSHARE'
}

export interface SignalingMessage {
  type: 'offer' | 'answer' | 'candidate' | 'join' | 'stroke' | 'chat' | 'file';
  from: string;
  payload: any;
}
