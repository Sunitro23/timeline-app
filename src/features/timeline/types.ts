
export interface TimelineEvent {
  id: string;
  region: string;
  title: string;
  description: string;
  structuredDescription?: {
    [key: string]: string;
  };
  imageUrl?: string;
  timestamp: number;
}
