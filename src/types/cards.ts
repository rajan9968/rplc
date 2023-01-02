export interface TitleImageCardProps {
  imgUrl: string;
  title: string;
}
export interface ImageTitleDescCardProps {
  imgUrl: string;
  title: string;
  description: string;
}
export interface TextOverlayCardProps {
  imgUrl: string;
  title: string;
  description: string;
  list?: string[];
}

export interface HorizontalCardProps {
  imgUrl: string;
  title: string;
  desc: string;
  date: Date | string;
}
