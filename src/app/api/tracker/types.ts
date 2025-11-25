export interface TrackerItem {
    id: number;
    name: string;
    type: string;
    description: string | null;
    acquiredAt: string; 
}

export type TrackerItemInput = Omit<TrackerItem, 'id' | 'acquiredAt'>;