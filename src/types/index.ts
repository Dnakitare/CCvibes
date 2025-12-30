export interface OpenverseImage {
  id: string;
  title: string;
  url: string;
  creator: string;
  creator_url: string;
  license: string;
  license_url: string;
  foreign_landing_url: string;
}

export interface OpenverseAudio {
  id: string;
  title: string;
  url: string;
  creator: string;
  creator_url: string;
  license: string;
  license_url: string;
  foreign_landing_url: string;
  duration: number;
}

export interface OpenverseResponse<T> {
  result_count: number;
  page_count: number;
  results: T[];
}

export interface MediaState {
  images: OpenverseImage[];
  audio: OpenverseAudio[];
  currentImageIndex: number;
  isPlaying: boolean;
  isLoading: boolean;
  error: string | null;
}
