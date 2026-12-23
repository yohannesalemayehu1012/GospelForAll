
'use client';

import { useState, useEffect, useMemo } from 'react';
import { Video } from '@/types/video';
import { useNavigation } from '@/contexts/NavigationContext';
import { useSiteConfig } from '@/contexts/SiteConfigContext';
import { useTranslation } from '@/i18n/useTranslation';
import ArtistSection from '@/components/Artists/ArtistSection';
import VideoGrid from '@/components/VideoGrid';
import VideoModal from '@/components/VideoModal';
import SeriesGrid from '@/components/Series/SeriesGrid';
import MapView from '@/components/Map/MapView';
import TimelineView from '@/components/Timeline/TimelineView';
import Header from '@/components/Header';
import Sidebar from '@/components/Sidebar/Sidebar';
import MobileDrawer from '@/components/Sidebar/MobileDrawer';
import SettingsModal from '@/components/Settings/SettingsModal';
import {
  ChevronLeft,
  List,
  Play,
  Sparkles,
  Music2,
} from 'lucide-react';
import { searchVideos } from '@/lib/searchUtils';
import { VideoGridSkeleton } from '@/components/Skeletons';

export default function Home() {
  const [videos, setVideos] = useState<Video[]>([]);
  const [selectedVideo, setSelectedVideo] = useState<Video | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  const {
    activeCategory,
    activeSeries,
    showSeriesOverview,
    openSeriesOverview,
    showMapPage,
    showTimelinePage,
    isSidebarExpanded,
    setCategories,
    setCategoriesLoading,
    setAvailableSeries,
    refreshTrigger,
  } = useNavigation();

  const { config } = useSiteConfig();
  const { t } = useTranslation();

  useEffect(() => {
    async function fetchVideos() {
      setLoading(true);
      setError(null);

      try {
        const url =
          refreshTrigger > 0
            ? '/api/videos?refresh=true'
            : '/api/videos';

        const response = await fetch(url);
        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.error || 'Failed to fetch videos');
        }

        setVideos(data.videos);

        if (data.categories) {
          setCategories(data.categories);
        }

        const seriesSet = new Set<string>();

        for (const video of data.videos) {
          if (video.metadata?.series) {
            seriesSet.add(video.metadata.series);
          }
        }

        setAvailableSeries(Array.from(seriesSet).sort());
      } catch (err) {
        setError(
          err instanceof Error ? err.message : 'An error occurred'
        );
      } finally {
        setLoading(false);
        setCategoriesLoading(false);
      }
    }

    fetchVideos();
  }, [
    refreshTrigger,
    setCategories,
    setCategoriesLoading,
    setAvailableSeries,
  ]);

  // Search videos
  const searchFilteredVideos = useMemo(() => {
    return searchVideos(videos, searchQuery);
  }, [videos, searchQuery]);

  // Apply category and series filters
  const filteredVideos = useMemo(() => {
    let result = searchFilteredVideos;

    if (activeCategory) {
      result = result.filter(
        (video) => video.categoryId === activeCategory
      );
    }

    if (activeSeries) {
      result = result.filter(
        (video) => video.metadata?.series === activeSeries
      );
    }

    return result;
  }, [searchFilteredVideos, activeCategory, activeSeries]);

  // Show the featured section only on the main homepage
  const isHomePage =
    !activeCategory &&
    !activeSeries &&
    !searchQuery.trim();

  // Use the first available video as the featured video
  const featuredVideo = isHomePage ? videos[0] : undefined;

  // Prevent the featured video from appearing twice
  const gridVideos = featuredVideo
    ? filteredVideos.filter(
        (video) =>
          !(
            video.id === featuredVideo.id &&
            video.playlistId === featuredVideo.playlistId
          )
      )
    : filteredVideos;

  const handleVideoClick = (video: Video) => {
    setSelectedVideo(video);
  };

  const handleCloseModal = () => {
    setSelectedVideo(null);
  };

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-yt-bg">
      {/* Header */}
      <Header
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
      />

      {/* Desktop Sidebar */}
      <Sidebar />

      {/* Mobile Navigation */}
      <MobileDrawer />

      {/* Settings */}
      <SettingsModal />

      {/* Main Content */}
      <main
        className={`
          pt-14 min-h-screen transition-all duration-200
          md:ml-16
          ${isSidebarExpanded ? 'md:ml-60' : 'md:ml-16'}
        `}
      >
        <div className="p-4 md:p-6 max-w-[1800px] mx-auto">

          {/* Loading */}
          {loading ? (
            <VideoGridSkeleton />
          ) : error ? (
            <div className="text-center py-12">
              <p className="text-red-500 mb-4">
                {t('videos.error')}: {error}
              </p>

              <p className="text-gray-500 dark:text-yt-text-secondary text-sm">
                {t('error.api_key')}
              </p>
            </div>
          ) : showSeriesOverview && config.enableSeries ? (
            <SeriesGrid videos={searchFilteredVideos} />
          ) : showMapPage && config.enableMap ? (
            <MapView
              videos={searchFilteredVideos}
              onVideoClick={handleVideoClick}
            />
          ) : showTimelinePage && config.enableTimeline ? (
            <TimelineView
              videos={searchFilteredVideos}
              onVideoClick={handleVideoClick}
            />
          ) : (
            <>

              {/* Featured Homepage Banner */}
              {featuredVideo && (
                <section className="mb-10">
                  <div className="relative isolate overflow-hidden rounded-2xl min-h-[280px] md:min-h-[380px] bg-[#101010]">

                    {/* Background Thumbnail */}
                    <img
                      src={featuredVideo.thumbnailHigh}
                      alt={featuredVideo.title}
                      className="absolute inset-0 w-full h-full object-cover opacity-50"
                    />

                    {/* Dark Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-b from-black/65 via-black/55 to-black/75" />

                    {/* Featured Content */}
                    <div className="relative z-10 mx-auto flex min-h-[280px] max-w-3xl flex-col items-center justify-center p-6 text-center md:min-h-[380px] md:p-12">

                      <div className="mb-5 flex items-center justify-center gap-2">
                        <Sparkles className="w-4 h-4 text-[#D6A84B]" />

                        <span className="text-[#D6A84B] text-xs md:text-sm font-bold uppercase tracking-[0.2em]">
                          Featured Worship
                        </span>
                      </div>

                      <h1 className="text-white text-3xl md:text-5xl font-bold leading-tight mb-4">
                          Jesus is Lord
                      </h1>

                      <p className="mb-6 max-w-xl text-sm leading-relaxed text-gray-200 md:text-base">
                        Discover Ethiopian Protestant gospel music,
                        worship songs, and Christian music videos.
                        Let every song inspire your faith and worship.
                      </p>

                      <div className="mb-6 max-w-2xl">
                        <p className="text-white font-semibold text-base md:text-lg line-clamp-2">
                          {featuredVideo.title}
                        </p>

                        <p className="text-gray-300 text-sm mt-1">
                          {featuredVideo.channelTitle}
                        </p>
                      </div>

                      <div className="flex justify-center">
                        <button
                          onClick={() => handleVideoClick(featuredVideo)}
                          className="inline-flex items-center gap-3 rounded-full bg-[#D6A84B] hover:bg-[#e5ba65] text-black font-bold px-7 py-3 transition-all duration-200 hover:scale-105 shadow-lg"
                        >
                          <Play className="w-5 h-5 fill-current" />
                          Watch Featured Video
                        </button>
                      </div>
                    </div>

                    {/* Decorative Music Icon */}
                    <div className="absolute right-8 bottom-8 hidden lg:flex items-center justify-center w-24 h-24 rounded-full border border-white/20 bg-white/5 backdrop-blur-sm">
                      <Music2 className="w-10 h-10 text-[#D6A84B]" />
                    </div>
                  </div>
                </section>
              )}

              {/* Welcome Section */}
              {isHomePage && (
                <section className="mb-8">
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
                    <div>
                      <h2 className="text-2xl font-bold text-gray-900 dark:text-yt-text">
                        Explore Gospel Music
                      </h2>

                      <p className="mt-2 text-sm text-gray-500 dark:text-yt-text-secondary">
                        Discover songs of praise, worship, and faith.
                      </p>
                    </div>

                    <div className="flex items-center gap-2 text-[#D6A84B] text-sm font-medium">
                      <Music2 className="w-5 h-5" />
                      Ethiopian Christian Music
                    </div>
                  </div>
                </section>
              )}

              {/* Featured Ethiopian Gospel Artists */}
              {isHomePage && (
                <ArtistSection />
              )}

              {/* Back Button for Series */}
              {activeSeries && (
                <div className="mb-6">
                  <button
                    onClick={openSeriesOverview}
                    className="flex items-center gap-2 text-gray-600 dark:text-yt-text-secondary hover:text-primary transition-colors"
                  >
                    <ChevronLeft className="w-5 h-5" />
                    <span>{t('series.back')}</span>
                  </button>

                  <div className="flex items-center gap-3 mt-3 pb-2 border-b border-gray-200 dark:border-yt-border">
                    <List className="w-6 h-6 text-primary" />

                    <h2 className="text-xl font-bold text-gray-900 dark:text-yt-text">
                      {activeSeries}
                    </h2>

                    <span className="text-sm text-gray-500 dark:text-yt-text-secondary">
                      ({filteredVideos.length} {t('series.videos')})
                    </span>
                  </div>
                </div>
              )}

              {/* Video Sections */}
              {gridVideos.length > 0 ? (
                <VideoGrid
                  videos={gridVideos}
                  onVideoClick={handleVideoClick}
                  groupByCategory={
                    !activeCategory &&
                    !activeSeries &&
                    !searchQuery.trim()
                  }
                />
              ) : (
                !featuredVideo && (
                  <VideoGrid
                    videos={gridVideos}
                    onVideoClick={handleVideoClick}
                    groupByCategory={false}
                  />
                )
              )}

            </>
          )}
        </div>
      </main>

      {/* YouTube Video Player Modal */}
      {selectedVideo && (
        <VideoModal
          video={selectedVideo}
          onClose={handleCloseModal}
        />
      )}
    </div>
  );
}
