export type ElementType = 'Aero' | 'Electro' | 'Fusion' | 'Glacio' | 'Havoc' | 'Spectro';

export type WeaponType = 'Broadblade' | 'Sword' | 'Pistols' | 'Rectifier' | 'Gauntlets';

export interface Resonator {
  id: string;
  name: string;
  rarity: 4 | 5;
  element: ElementType;
  weapon: WeaponType;
  role: string;
  quote: string;
  specialty: string;
  description: string;
  stats: {
    hp: number;
    atk: number;
    def: number;
  };
  skills: {
    name: string;
    type: string;
    description: string;
  }[];
  avatarColor: string;
  accentColor: string;
}

export interface Echo {
  id: string;
  name: string;
  cost: 4 | 3 | 1;
  classType: 'Calamity' | 'Overlord' | 'Elite' | 'Common';
  setName: string;
  setBonus: string;
  activeSkill: string;
  description: string;
}

export interface GameEvent {
  id: string;
  title: string;
  category: 'Gacha Banner' | 'Limited Event' | 'System Update';
  status: 'Ongoing' | 'Upcoming' | 'Ended';
  dateRange: string;
  badge: string;
  description: string;
  rewards: string[];
}
