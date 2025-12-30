import { useState, useCallback } from 'react';
import type { OpenverseImage, OpenverseAudio } from '../types';
import { searchImages, searchAudio } from '../services/openverseApi';

export function useMedia() {
  const [images, setImages] = useState<OpenverseImage[]>([]);
  const [audio, setAudio] = useState<OpenverseAudio[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const search = useCallback(async (query: string) => {
    if (!query.trim()) return;

    setIsLoading(true);
    setError(null);

    try {
      const [imageResults, audioResults] = await Promise.all([
        searchImages(query),
        searchAudio(query),
      ]);

      setImages(imageResults.results);
      setAudio(audioResults.results);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to search media');
    } finally {
      setIsLoading(false);
    }
  }, []);

  const clearMedia = useCallback(() => {
    setImages([]);
    setAudio([]);
    setError(null);
  }, []);

  return {
    images,
    audio,
    isLoading,
    error,
    search,
    clearMedia,
  };
}
