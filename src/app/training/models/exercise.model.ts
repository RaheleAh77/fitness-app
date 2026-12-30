export interface Exercise {
  id: string;
  name: string;
  nameEn?: string;
  duration: number;
  calories: number;
  date?: Date;
  state?: 'completed' | 'canceled' | null;
}
