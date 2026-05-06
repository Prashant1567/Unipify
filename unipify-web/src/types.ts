export interface EventData {
  id: string;
  title: string;
  date: string;
  location: string;
  description: string;
  source: 'Luma' | 'Eventbrite' | 'Commudle';
  category: string[];
  imageUrl: string;
  isBookmarked: boolean;
  link?: string;
}
