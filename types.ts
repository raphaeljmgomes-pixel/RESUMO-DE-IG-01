
export interface Unit {
  id: number;
  title: string;
  content: string;
  status: 'completed' | 'generating' | 'pending';
}

export interface AppState {
  units: Unit[];
  currentUnitIndex: number;
  isInitialLoading: boolean;
  isGeneratingNext: boolean;
  error: string | null;
}
