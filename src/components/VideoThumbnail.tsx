import { useState } from 'react';
import { PlayIcon } from '@heroicons/react/24/solid';

interface VideoThumbnailProps {
  title: string;
  youtubeId: string;
  duration?: string;
}

export function VideoThumbnail({ title, youtubeId, duration }: VideoThumbnailProps) {
  const [loaded, setLoaded] = useState(false);
  const thumbnailUrl = `https://img.youtube.com/vi/${youtubeId}/mqdefault.jpg`;
  const youtubeUrl = `https://www.youtube.com/watch?v=${youtubeId}`;

  return (
    <a
      href={youtubeUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="video-thumbnail"
    >
      <div className="thumbnail-wrapper">
        {!loaded && <div className="absolute inset-0 skeleton" />}
        <img
          src={thumbnailUrl}
          alt={title}
          className={`w-full h-full object-cover transition-opacity duration-300 ${loaded ? 'opacity-100' : 'opacity-0'}`}
          onLoad={() => setLoaded(true)}
        />
        <div className="thumbnail-overlay" />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="play-button">
            <PlayIcon className="play-icon" />
          </div>
        </div>
        {duration && (
          <div className="duration-badge">
            {duration}
          </div>
        )}
      </div>
      <div className="thumbnail-title">
        <p className="title-text">{title}</p>
      </div>
    </a>
  );
}
