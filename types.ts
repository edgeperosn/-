export enum RoomType {
  LIVING_ROOM = 'Living Room',
  BEDROOM = 'Bedroom',
  KITCHEN = 'Kitchen',
  BATHROOM = 'Bathroom',
  DINING_ROOM = 'Dining Room',
  OFFICE = 'Home Office',
  BALCONY = 'Balcony/Terrace',
  COMMERCIAL = 'Commercial Space',
  EXTERIOR = 'Exterior Facade'
}

export enum DesignStyle {
  MODERN = 'Modern',
  MINIMALIST = 'Minimalist',
  SCANDINAVIAN = 'Scandinavian',
  INDUSTRIAL = 'Industrial',
  MID_CENTURY = 'Mid-Century Modern',
  LUXURY_CLASSIC = 'Luxury Classic',
  JAPANDI = 'Japandi',
  BOHEMIAN = 'Bohemian',
  CYBERPUNK = 'Cyberpunk/Futuristic',
  NATURE_INSPIRED = 'Biophilic'
}

export enum ImageResolution {
  RES_1K = '1K',
  RES_2K = '2K',
  RES_4K = '4K'
}

export enum AspectRatio {
  SQUARE = '1:1',
  PORTRAIT = '3:4',
  LANDSCAPE = '4:3',
  WIDE = '16:9',
  TALL = '9:16'
}

export interface RenderConfig {
  roomType: RoomType;
  style: DesignStyle;
  prompt: string;
  resolution: ImageResolution;
  aspectRatio: AspectRatio;
}

export interface GenerationState {
  isGenerating: boolean;
  progress: number; // 0-100 placeholder
  error: string | null;
}
