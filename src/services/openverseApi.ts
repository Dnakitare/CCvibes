import type { OpenverseImage, OpenverseAudio, OpenverseResponse } from '../types';

const BASE_URL = 'https://api.openverse.org/v1';

export async function searchImages(query: string, page = 1): Promise<OpenverseResponse<OpenverseImage>> {
  const params = new URLSearchParams({
    q: query,
    page: page.toString(),
    page_size: '20',
  });

  const response = await fetch(`${BASE_URL}/images/?${params}`);

  if (!response.ok) {
    throw new Error(`Failed to fetch images: ${response.statusText}`);
  }

  return response.json();
}

export async function searchAudio(query: string, page = 1): Promise<OpenverseResponse<OpenverseAudio>> {
  const params = new URLSearchParams({
    q: query,
    page: page.toString(),
    page_size: '20',
  });

  const response = await fetch(`${BASE_URL}/audio/?${params}`);

  if (!response.ok) {
    throw new Error(`Failed to fetch audio: ${response.statusText}`);
  }

  return response.json();
}
