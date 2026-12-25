export interface AlmanacDay {
  date: string;
  lunar: string;
  rating: 'Baik' | 'Biasa' | 'Kurang baik';
  recommended: string;
  avoid: string;
}
