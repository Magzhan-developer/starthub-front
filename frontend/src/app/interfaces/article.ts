import { Data } from "@angular/router";

export interface Article {
  id: number;
  title: string;
  date: Data;
  author: string;
  comments: number;
  likes: number;
  isLiked: boolean;
}
