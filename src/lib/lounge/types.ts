export type LoungeMediaType = "image" | "pdf";
export type LoungeFitMode = "contain" | "cover";
export type LoungeTransition = "fade" | "slide" | "none";

export interface LoungeDisplayConfig {
  id: string;
  slug: string;
  name: string;
  sortOrder: number;
  defaultDuration: number;
  fit: LoungeFitMode;
  transition: LoungeTransition;
  background: string;
  pollInterval: number;
}

export interface LoungeSlideItem {
  id: string;
  title: string;
  mediaType: LoungeMediaType;
  url: string;
  displays: string[];
  allDisplays: boolean;
  duration?: number | undefined;
  fit?: LoungeFitMode | undefined;
  background?: string | undefined;
  sortOrder: number;
  startsAt?: string | undefined;
  endsAt?: string | undefined;
}

export interface LoungePlaylist {
  display: LoungeDisplayConfig;
  slides: LoungeSlideItem[];
  version: string;
  generatedAt: string;
}
