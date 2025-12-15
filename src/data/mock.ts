import { User, Video, ChatPreview, Message } from "../types";

export const CURRENT_USER: User = {
  id: "me",
  username: "produttore_milano",
  displayName: "Marco Rossi",
  avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&h=150&fit=crop",
  isArtist: false,
  followers: 1200,
  following: 450,
  bio: "Talent Scout @ MusicLabelIT 🇮🇹 | Cerco nuove voci",
};

export const MOCK_USERS: User[] = [
  {
    id: "u1",
    username: "giulia_singer",
    displayName: "Giulia V.",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop",
    isArtist: true,
    followers: 45000,
    following: 120,
    bio: "Cantautrice Pop/Indie. Nuovo singolo fuori ora! 🎤",
  },
  {
    id: "u2",
    username: "rock_band_official",
    displayName: "The Rebels",
    avatar: "https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?w=150&h=150&fit=crop",
    isArtist: true,
    followers: 12000,
    following: 50,
    bio: "Rock n Roll non morirà mai. Tour estivo in arrivo.",
  },
  {
    id: "u3",
    username: "dj_alex",
    displayName: "DJ Alex",
    avatar: "https://images.unsplash.com/photo-1527980965255-d3b416303d12?w=150&h=150&fit=crop",
    isArtist: true,
    followers: 89000,
    following: 300,
    bio: "Techno vibes from Rome.",
  },
];

export const MOCK_VIDEOS: Video[] = [
  {
    id: "v1",
    url: "https://assets.mixkit.co/videos/preview/mixkit-girl-playing-acoustic-guitar-in-a-field-39722-large.mp4",
    thumbnail: "https://images.unsplash.com/photo-1510915361894-db8b60106cb1?w=600&q=80",
    user: MOCK_USERS[0],
    description: "Provando il ritornello del nuovo pezzo... che ne pensate? 🎸 #newmusic #indieit",
    songName: "Giulia V. - Original Sound",
    likes: 12400,
    comments: 342,
    shares: 120,
  },
  {
    id: "v2",
    url: "https://assets.mixkit.co/videos/preview/mixkit-dj-playing-music-at-a-nightclub-42589-large.mp4",
    thumbnail: "https://images.unsplash.com/photo-1571266028243-3716f02d2d2e?w=600&q=80",
    user: MOCK_USERS[2],
    description: "Serata incredibile ieri a Milano! 🔥 #techno #djlife",
    songName: "DJ Alex - Midnight Mix",
    likes: 45000,
    comments: 890,
    shares: 2300,
  },
  {
    id: "v3",
    url: "https://assets.mixkit.co/videos/preview/mixkit-man-playing-drums-in-a-studio-43846-large.mp4",
    thumbnail: "https://images.unsplash.com/photo-1519892300165-cb5542fb47c7?w=600&q=80",
    user: MOCK_USERS[1],
    description: "Sessione di registrazione. Il nuovo album spacca. 🥁",
    songName: "The Rebels - Studio Session",
    likes: 8900,
    comments: 120,
    shares: 50,
  },
];

export const MOCK_CHATS: ChatPreview[] = [
  {
    id: "c1",
    user: MOCK_USERS[0],
    lastMessage: "Grazie per l'opportunità! Quando possiamo sentirci?",
    timestamp: "10:30",
    unread: 2,
  },
  {
    id: "c2",
    user: MOCK_USERS[1],
    lastMessage: "Ti mando la demo entro stasera.",
    timestamp: "Ieri",
    unread: 0,
  },
];

export const MOCK_MESSAGES: Message[] = [
  {
    id: "m1",
    senderId: "u1",
    text: "Ciao Marco! Ho visto che cerchi nuove voci.",
    timestamp: "10:28",
    isMe: false,
  },
  {
    id: "m2",
    senderId: "me",
    text: "Ciao Giulia, sì esatto! Il tuo ultimo video mi ha colpito molto.",
    timestamp: "10:29",
    isMe: true,
  },
  {
    id: "m3",
    senderId: "u1",
    text: "Grazie per l'opportunità! Quando possiamo sentirci?",
    timestamp: "10:30",
    isMe: false,
  },
];
