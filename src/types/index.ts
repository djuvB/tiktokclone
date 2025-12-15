export interface User {
  id: string;
  username: string;
  displayName: string;
  avatar: string;
  isArtist: boolean;
  followers: number;
  following: number;
  bio: string;
}

export interface Video {
  id: string;
  url: string;
  thumbnail: string;
  user: User;
  description: string;
  songName: string;
  likes: number;
  comments: number;
  shares: number;
}

export interface Message {
  id: string;
  senderId: string;
  text: string;
  timestamp: string;
  isMe: boolean;
}

export interface ChatPreview {
  id: string;
  user: User;
  lastMessage: string;
  timestamp: string;
  unread: number;
}
