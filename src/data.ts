export type Stage = 'Main Stage' | 'Lake Stage' | 'Barn Stage';
export type Day = 'Friday' | 'Saturday';

export interface Gig {
  id: string;
  artist: string;
  stage: Stage;
  day: Day;
  time: string;
  genre: string;
}

export const gigs: Gig[] = [
  { id: '1', artist: 'Kielo & The Pines', stage: 'Main Stage', day: 'Friday', time: '16:00', genre: 'Indie Folk' },
  { id: '2', artist: 'Pohjanmaa Echo', stage: 'Lake Stage', day: 'Friday', time: '17:30', genre: 'Electronic' },
  { id: '3', artist: 'Sisu Brass', stage: 'Barn Stage', day: 'Friday', time: '19:00', genre: 'Jazz / Funk' },
  { id: '4', artist: 'Aava', stage: 'Main Stage', day: 'Friday', time: '21:00', genre: 'Alt-Pop' },
  { id: '5', artist: 'Metsän Henki', stage: 'Lake Stage', day: 'Saturday', time: '15:00', genre: 'Ambient' },
  { id: '6', artist: 'Alavus All-Stars', stage: 'Barn Stage', day: 'Saturday', time: '17:00', genre: 'Folk Rock' },
  { id: '7', artist: 'Valkea', stage: 'Main Stage', day: 'Saturday', time: '20:00', genre: 'Rock' },
  { id: '8', artist: 'Night Heron', stage: 'Lake Stage', day: 'Saturday', time: '22:30', genre: 'Synthwave' },
];

