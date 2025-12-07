import { DesignStyle, RoomType, ImageResolution, AspectRatio } from './types';

export const ROOM_TYPES = Object.values(RoomType);
export const DESIGN_STYLES = Object.values(DesignStyle);
export const RESOLUTIONS = Object.values(ImageResolution);
export const ASPECT_RATIOS = Object.values(AspectRatio);

export const DEFAULT_CONFIG = {
  roomType: RoomType.LIVING_ROOM,
  style: DesignStyle.MODERN,
  prompt: "",
  resolution: ImageResolution.RES_1K,
  aspectRatio: AspectRatio.SQUARE
};
