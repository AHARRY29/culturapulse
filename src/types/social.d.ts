// Types pour les fonctionnalités du feed social

export interface User {
  id: string;
  name: string;
  image: string;
  email?: string;
}

export interface Comment {
  id: string;
  content: string;
  createdAt: string;
  user: User;
}

export interface Like {
  id: string;
  user: User;
}

export interface Post {
  id: string;
  content: string;
  type: 'Playlist' | 'Look' | 'UGC'; // UGC = User Generated Content
  attachedData?: any; // Playlist ou Look
  createdAt: string;
  user: User;
  likes: Like[];
  comments: Comment[];
  imageUrl?: string;
  likeCount: number;
  commentCount: number;
}

export interface PaginationData {
  page: number;
  limit: number;
  totalPosts: number;
  totalPages: number;
}

export interface PostResponse {
  posts: Post[];
  pagination: PaginationData;
}
