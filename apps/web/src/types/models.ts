export type Instrument = 'SINGER' | 'DRUMMER' | 'GUITARRIST' | 'BASSIST' | 'PIANIST' | 'OTHER';

export interface Profile {
  id: string;
  username: string;
  email: string;
  instrument?: Instrument;
  avatar?: string;
}

export interface Section {
  name: string;
  color: string;
  length: number;
  description?: string;
  easyscore?: string;
}

export interface BlackSection {
  name: string;
  color: string;
  length: number;
  description?: string;
  easyscore?: string;
}

export interface Compo {
  id: string;
  title: string;
  author: Profile;
  date: string;
  instrument?: Instrument;
  list: Section[];
  blackList: BlackSection[];
  public: boolean;
}
