export interface Article {
  id: number;
  author_id:number;
  title: string;
  subtitle: string;
  cover:string
}

export interface blogEntity{
  id:number,
  author_id:number,
  title:string,
  subtitle:string,
  cover:string,
  content:string,
  published_at:string
  images:{
    image_name:string,
    image_url:string,
  }[]
}
