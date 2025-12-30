import type { OpenverseImage, OpenverseAudio } from '../types';

interface AttributionProps {
  media: OpenverseImage | OpenverseAudio | undefined;
  type: 'image' | 'audio';
}

export function Attribution({ media, type }: AttributionProps) {
  if (!media) return null;

  return (
    <div className="mt-2 p-2 rounded bg-black/30 text-xs text-white/60">
      <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
        <span className="capitalize">{type}:</span>
        {media.creator && (
          <>
            <span>by</span>
            {media.creator_url ? (
              <a
                href={media.creator_url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-indigo-400 hover:text-indigo-300"
              >
                {media.creator}
              </a>
            ) : (
              <span>{media.creator}</span>
            )}
          </>
        )}
        {media.license && (
          <>
            <span>|</span>
            {media.license_url ? (
              <a
                href={media.license_url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-indigo-400 hover:text-indigo-300"
              >
                {media.license}
              </a>
            ) : (
              <span>{media.license}</span>
            )}
          </>
        )}
        {media.foreign_landing_url && (
          <>
            <span>|</span>
            <a
              href={media.foreign_landing_url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-indigo-400 hover:text-indigo-300"
            >
              Source
            </a>
          </>
        )}
      </div>
    </div>
  );
}
