export interface TitleImageCardProps {
  imgUrl: string;
  title: string;
}
export interface ImageTitleDescCardProps {
  imgUrl: string;
  title: string;
  description: string;
  onClick: () => void;
}
export interface TextOverlayCardProps {
  imgUrl: string;
  title: string;
  description: string;
  list?: string[];
  onClick: () => void;
}

export interface HorizontalCardProps {
  imgUrl: string;
  title: string;
  desc: string;
  date: Date | string;
  link: string;
}

export interface UserCardProps {
  imgUrl: string;
  name: string;
  designation: string;
}
export interface BrochureCardProps {
  imgUrl: string;
  name: string;
  onClick: () => void;
}
export interface ImagePreviewCardProps {
  url: string;
  title?: string;
}
