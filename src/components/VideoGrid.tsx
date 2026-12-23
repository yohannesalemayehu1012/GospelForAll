
'use client';

import { useMemo, useRef } from 'react';
import { Video } from '@/types/video';
import { useTranslation } from '@/i18n/useTranslation';
import VideoCard from './VideoCard';
import { useNavigation } from '@/contexts/NavigationContext';
import { DynamicIcon } from './Icons/DynamicIcon';
import { ChevronLeft, ChevronRight, Music2 } from 'lucide-react';

interface VideoGridProps {
  videos: Video[];
  onVideoClick: (video: Video) => void;
  groupByCategory?: boolean;
}

export default function VideoGrid({
  videos,
  onVideoClick,
  groupByCategory = false,
}: VideoGridProps) {
  const { t } = useTranslation();
  const { categories } = useNavigation();

  const categoryLookup = useMemo(() => {
    const lookup: Record<
      string,
      { name: string; icon: typeof categories[0]['icon']; order: number }
    > = {};

    categories.forEach((cat, index) => {
      lookup[cat.id] = {
        name: cat.name,
        icon: cat.icon,
        order: index,
      };
    });

    return lookup;
  }, [categories]);

  const groupedVideos = useMemo(() => {
    if (!groupByCategory) return null;

    const groups: Record<string, Video[]> = {};

    for (const video of videos) {
      if (!groups[video.categoryId]) {
        groups[video.categoryId] = [];
      }

      groups[video.categoryId].push(video);
    }

    return Object.entries(groups).sort(([a], [b]) => {
      const orderA = categoryLookup[a]?.order ?? 99;
      const orderB = categoryLookup[b]?.order ?? 99;
      return orderA - orderB;
    });
  }, [videos, groupByCategory, categoryLookup]);

  if (videos.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-center">
        <div className="w-16 h-16 rounded-full bg-[#D6A84B]/10 flex items-center justify-center mb-4">
          <Music2 className="w-8 h-8 text-[#D6A84B]" />
        </div>

        <p className="text-gray-500 dark:text-yt-text-secondary">
          {t('videos.empty')}
        </p>
      </div>
    );
  }

  // Category rows with horizontal scrolling
  if (groupByCategory && groupedVideos) {
    return (
      <div className="space-y-12">
        {groupedVideos.map(([categoryId, categoryVideos]) => (
          <CategoryRow
            key={categoryId}
            categoryId={categoryId}
            categoryVideos={categoryVideos}
            categoryInfo={categoryLookup[categoryId]}
            onVideoClick={onVideoClick}
          />
        ))}
      </div>
    );
  }

  // Regular grid for search and filtered categories
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-5 gap-y-8">
      {videos.map((video) => (
        <VideoCard
          key={`${video.playlistId}-${video.id}`}
          video={video}
          onClick={() => onVideoClick(video)}
        />
      ))}
    </div>
  );
}

interface CategoryRowProps {
  categoryId: string;
  categoryVideos: Video[];
  categoryInfo?: {
    name: string;
    icon: any;
    order: number;
  };
  onVideoClick: (video: Video) => void;
}

function CategoryRow({
  categoryId,
  categoryVideos,
  categoryInfo,
  onVideoClick,
}: CategoryRowProps) {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: 'left' | 'right') => {
    if (!scrollRef.current) return;

    scrollRef.current.scrollBy({
      left: direction === 'left' ? -650 : 650,
      behavior: 'smooth',
    });
  };

  return (
    <section className="group/section">
      {/* Category Heading */}
      <div className="flex items-center justify-between gap-4 mb-5">
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-10 h-10 shrink-0 rounded-xl bg-[#D6A84B]/10 flex items-center justify-center">
            {categoryInfo ? (
              <DynamicIcon
                name={categoryInfo.icon}
                className="w-5 h-5 text-[#D6A84B]"
              />
            ) : (
              <Music2 className="w-5 h-5 text-[#D6A84B]" />
            )}
          </div>

          <div className="min-w-0">
            <h2 className="text-lg md:text-xl font-bold text-gray-900 dark:text-yt-text truncate">
              {categoryInfo?.name ?? categoryId}
            </h2>

            <p className="text-xs text-gray-500 dark:text-yt-text-secondary mt-0.5">
              {categoryVideos.length} videos
            </p>
          </div>
        </div>

        {/* Scroll Controls */}
        <div className="hidden sm:flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => scroll('left')}
            aria-label="Scroll videos left"
            className="w-9 h-9 rounded-full border border-gray-200 dark:border-yt-border flex items-center justify-center text-gray-600 dark:text-yt-text hover:bg-[#D6A84B] hover:text-black hover:border-[#D6A84B] transition-colors"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          <button
            type="button"
            onClick={() => scroll('right')}
            aria-label="Scroll videos right"
            className="w-9 h-9 rounded-full border border-gray-200 dark:border-yt-border flex items-center justify-center text-gray-600 dark:text-yt-text hover:bg-[#D6A84B] hover:text-black hover:border-[#D6A84B] transition-colors"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Horizontal Video List */}
      <div
        ref={scrollRef}
        className="flex gap-5 overflow-x-auto pb-4 scroll-smooth snap-x snap-mandatory scrollbar-hide"
      >
        {categoryVideos.map((video) => (
          <div
            key={`${video.playlistId}-${video.id}`}
            className="flex-none w-[260px] sm:w-[280px] lg:w-[300px] snap-start"
          >
            <VideoCard
              video={video}
              onClick={() => onVideoClick(video)}
            />
          </div>
        ))}
      </div>
    </section>
  );
}
