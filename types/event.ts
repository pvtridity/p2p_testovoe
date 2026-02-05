export interface Event {
  id: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  category: string;
  date: string;
  imageUrl: string;
  location: string;
  organizer: string;
  price?: number;
  capacity?: number;
  tags?: string[];
}
