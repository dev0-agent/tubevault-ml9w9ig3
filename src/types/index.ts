export interface Note {
  id: string;
  timestamp: number;
  text: string;
}

export interface Tag {
  id: string;
  name: string;
}

export interface Video {
  id: string;
  youtubeId: string;
  title: string;
  thumbnail: string;
  duration: number;
  tags: string[];
  notes: Note[];
}