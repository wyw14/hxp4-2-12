export interface HexCoord {
  q: number;
  r: number;
}

export enum HexType {
  EMPTY = 'empty',
  NUTRIENT = 'nutrient',
  POLLUTED = 'polluted',
  MYCELIUM = 'mycelium',
  START = 'start',
}

export interface HexCell {
  coord: HexCoord;
  type: HexType;
  nutrientId?: string;
}

export interface GameState {
  id: string;
  level: number;
  gridRadius: number;
  cells: Record<string, HexCell>;
  nutrients: string[];
  connectedNutrients: string[];
  startCoord: HexCoord;
  myceliumCells: HexCoord[];
  steps: number;
  optimalSteps: number;
  status: 'playing' | 'won' | 'lost';
  createdAt: number;
  updatedAt: number;
}

export interface CreateGameRequest {
  level?: number;
  gridRadius?: number;
}

export interface ExtendMyceliumRequest {
  coord: HexCoord;
}

export interface PathSegment {
  from: HexCoord;
  to: HexCoord;
  fromName: string;
  toName: string;
  playerSteps: number;
  optimalSteps: number;
  extraSteps: number;
  playerPath: HexCoord[];
  optimalPath: HexCoord[];
}

export interface PathComparison {
  playerTotalSteps: number;
  optimalTotalSteps: number;
  extraSteps: number;
  segments: PathSegment[];
  worstSegment: PathSegment;
  optimalVisitOrder: string[];
  playerVisitOrder: string[];
}

export interface GameStateWithComparison extends GameState {
  pathComparison?: PathComparison;
}

export interface ApiResponse<T = void> {
  success: boolean;
  data?: T;
  error?: string;
}
