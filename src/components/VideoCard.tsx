
'use client';

import { Video } from '@/types/video';
import { useSettings } from '@/contexts/SettingsContext';
import { Play, Clock } from 'lucide-react';

interface VideoCardProps {
  video: Video;
  onClick: () => void;
}

export default function VideoCard({ video, onClick }: VideoCardProps) {
  const { settings } = useSettings();

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);

    return date.toLocaleDateString(
      settings.language === 'de' ? 'de-DE' : 'en-US',
      {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
      }
    );
  };

  const formatDuration = (seconds: number) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;

    if (hours > 0) {
      return `${hours}:${minutes.toString().padStart(2, '0')}:${secs
        .toString()
        .padStart(2, '0')}`;
    }

    return `${minutes}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={`Play ${video.title}`}
      className="group w-full text-left cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D6A84B] rounded-xl"
    >
      {/* Thumbnail */}
      <div className="relative aspect-video overflow-hidden rounded-xl bg-gray-200 dark:bg-yt-surface shadow-sm transition-all duration-300 group-hover:shadow-xl group-hover:shadow-black/20">

        <img
          src={video.thumbnailHigh}
          alt={video.title}
          className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-110"
          loading="lazy"
        />

        {/* Hover Overlay */}
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-all duration-300" />

        {/* Center Play Button */}
        <div className="absolute inset-0 flex items-center justify-center opacity-0 scale-75 group-hover:opacity-100 group-hover:scale-100 transition-all duration-300">
          <div className="w-14 h-14 rounded-full bg-[#D6A84B] flex items-center justify-center shadow-xl">
            <Play className="w-6 h-6 text-black fill-current ml-1" />
          </div>
        </div>

        {/* Duration */}
        {video.durationSeconds > 0 && (
          <span className="absolute bottom-2 right-2 flex items-center gap-1 px-2 py-1 bg-black/85 backdrop-blur-sm text-white text-xs font-semibold rounded-md">
            <Clock className="w-3 h-3" />
            {formatDuration(video.durationSeconds)}
          </span>
        )}

        {/* Play label */}
        <div className="absolute top-3 left-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <span className="bg-[#D6A84B] text-black text-[10px] font-bold uppercase tracking-wider px-2 py-1 rounded">
            Watch
          </span>
        </div>
      </div>

      {/* Video Information */}
      <div className="pt-3 px-0.5">
        <h3 className="font-semibold text-sm md:text-[15px] leading-snug line-clamp-2 text-gray-900 dark:text-yt-text group-hover:text-[#D6A84B] transition-colors duration-200">
          {video.title}
        </h3>

        <p className="text-gray-500 dark:text-yt-text-secondary text-xs mt-2 line-clamp-1">
          {video.channelTitle}
        </p>

        <p className="text-gray-400 dark:text-yt-text-secondary text-[11px] mt-1">
          {formatDate(video.displayDate)}
        </p>
      </div>
    </button>
  );
}
