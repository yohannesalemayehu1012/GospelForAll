
'use client';

import { useEffect, useState } from 'react';
import { ExternalLink, Music2, Youtube } from 'lucide-react';

type Artist = {
  id: string;
  name: string;
  initials: string;
  amharic?: string;
  channelUrl: string;
  directChannel?: boolean;
  type?: 'artist' | 'ministry';
};

const youtubeSearch = (name: string) =>
  `https://www.youtube.com/results?search_query=${encodeURIComponent(
    name + ' Ethiopian Protestant Gospel'
  )}`;

const artists: Artist[] = [
  {
    id: 'aster-abebe',
    name: 'Aster Abebe',
    initials: 'AA',
    channelUrl: 'https://www.youtube.com/@AsterAbebeOfficial',
    directChannel: true,
  },
  {
    id: 'betty-tezera',
    name: 'Betty Tezera',
    initials: 'BT',
    channelUrl: 'https://www.youtube.com/channel/UCxzv6XhDN3EOFBLMC-wPRoQ',
    directChannel: true,
  },
  {
    id: 'teddy-tadesse',
    name: 'Teddy Tadesse',
    initials: 'TT',
    channelUrl: 'https://www.youtube.com/c/TeddyTadesseOFFICIALChannel',
    directChannel: true,
  },
  {
    id: 'dawit-getachew',
    name: 'Dawit Getachew',
    initials: 'DG',
    amharic: 'ዳዊት ጌታቸው',
    channelUrl: 'https://www.youtube.com/@dawitgetachewabreham',
    directChannel: true,
  },
  {
    id: 'kalkidan-tilahun',
    name: 'Kalkidan Tilahun (Lily)',
    initials: 'KT',
    amharic: 'ቃልኪዳን ጥላሁን',
    channelUrl: youtubeSearch('Kalkidan Tilahun Lily'),
  },
  {
    id: 'samuel-negussie',
    name: 'Samuel Negussie',
    initials: 'SN',
    channelUrl: 'https://www.youtube.com/@officialsamuelnegussie',
    directChannel: true,
  },
  {
    id: 'yosef-kassa',
    name: 'Yosef Kassa (Jossy)',
    initials: 'YK',
    channelUrl: 'https://www.youtube.com/@yosefkassajossykassaoffici1565',
    directChannel: true,
  },
  {
    id: 'helina-dawit',
    name: 'Helina Dawit',
    initials: 'HD',
    amharic: 'ሄሊና ዳዊት',
    channelUrl: youtubeSearch('Helina Dawit'),
  },
  {
    id: 'azeb-hailu',
    name: 'Azeb Hailu',
    initials: 'AH',
    amharic: 'አዜብ ኃይሉ',
    channelUrl: 'https://www.youtube.com/@azebhailuofficial',
    directChannel: true,
  },
  {
    id: 'betty-girma',
    name: 'Betty Girma',
    initials: 'BG',
    amharic: 'ቤቲ ግርማ',
    channelUrl: 'https://www.youtube.com/@BettyGirmaofficial',
    directChannel: true,
  },
  {
    id: 'tamagn-muluneh',
    name: 'Tamagn Muluneh',
    initials: 'TM',
    amharic: 'ታማኝ ሙለነህ',
    channelUrl: 'https://www.youtube.com/@Tamagn',
    directChannel: true,
  },
  {
    id: 'mesfin-gutu',
    name: 'Mesfin Gutu',
    initials: 'MG',
    amharic: 'መስፍን ጉቱ',
    channelUrl: youtubeSearch('Mesfin Gutu'),
  },
  {
    id: 'tibebu-workeye',
    name: 'Tibebu Workeye',
    initials: 'TW',
    amharic: 'ጥበቡ ወርቅዬ',
    channelUrl: youtubeSearch('Tibebu Workeye'),
  },
  {
    id: 'meskerem-getu',
    name: 'Meskerem Getu',
    initials: 'MG',
    amharic: 'መስከረም ጌቱ',
    channelUrl: youtubeSearch('Meskerem Getu'),
  },
  {
    id: 'hanna-takle',
    name: 'Hanna Takle',
    initials: 'HT',
    channelUrl: youtubeSearch('Hanna Takle Ethiopian Gospel'),
  },
  {
    id: 'bereket-tesfaye',
    name: 'Bereket Tesfaye',
    initials: 'BT',
    channelUrl: 'https://www.youtube.com/c/BereketTesfayeOffical',
    directChannel: true,
  },
  {
    id: 'solomon-aemu',
    name: 'Solomon Aemu',
    initials: 'SA',
    channelUrl: youtubeSearch('Solomon Aemu Gospel'),
  },
  {
    id: 'cfw-worship',
    name: 'CFW Worship Ministry',
    initials: 'CFW',
    channelUrl: 'https://www.youtube.com/@CFWWORSHIPMINISTRY',
    directChannel: true,
    type: 'ministry',
  },
  {
    id: 'kingdom-sound',
    name: 'Kingdom Sound',
    initials: 'KS',
    channelUrl: 'https://www.youtube.com/@kingdomsoundministry',
    directChannel: true,
    type: 'ministry',
  },
  {
    id: 'bereket-wubishet',
    name: 'Bereket Wubishet',
    initials: 'BW',
    channelUrl: youtubeSearch('Bereket Wubishet Ethiopian Gospel'),
  },
  {
    id: 'yohannis-getaye',
    name: 'Yohannis Getaye',
    initials: 'YG',
    channelUrl: youtubeSearch('Yohannis Getaye Ethiopian Gospel'),
  },
  {
    id: 'nazret-amanuel',
    name: 'Nazret Amanuel',
    initials: 'NA',
    channelUrl: youtubeSearch('Nazret Amanuel Gospel'),
  },
  {
    id: 'daniel-amdemichael',
    name: 'Daniel Amdemichael',
    initials: 'DA',
    channelUrl: youtubeSearch('Daniel Amdemichael Gospel'),
  },
  {
    id: 'lidya-gossaye',
    name: 'Lidya Gossaye',
    initials: 'LG',
    channelUrl: youtubeSearch('Lidya Gossaye Gospel'),
  },
];

export default function ArtistSection() {
  const [artistImages, setArtistImages] = useState<Record<string, string>>(
    {}
  );

  useEffect(() => {
    let active = true;

    async function loadArtistImages() {
      try {
        const response = await fetch('/api/artists');

        if (!response.ok) {
          throw new Error('Could not load artist images');
        }

        const data = await response.json();

        if (active) {
          setArtistImages(data.artists || {});
        }
      } catch (error) {
        console.error('Artist image loading error:', error);
      }
    }

    loadArtistImages();

    return () => {
      active = false;
    };
  }, []);

  return (
    <section className="mb-12">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-11 h-11 rounded-xl bg-[#D6A84B]/10 flex items-center justify-center">
          <Music2 className="w-6 h-6 text-[#D6A84B]" />
        </div>

        <div>
          <h2 className="text-xl md:text-2xl font-bold text-gray-900 dark:text-yt-text">
            Ethiopian Gospel Artists & Ministries
          </h2>

          <p className="text-sm text-gray-500 dark:text-yt-text-secondary mt-1">
            Discover singers, worship leaders, and gospel ministries.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
        {artists.map((artist) => (
          <a
            key={artist.id}
            href={artist.channelUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group rounded-2xl border border-gray-200 dark:border-yt-border bg-white dark:bg-yt-surface p-4 text-center transition-all duration-300 hover:-translate-y-1 hover:border-[#D6A84B] hover:shadow-xl"
          >
            <div className="relative mx-auto w-20 h-20 md:w-24 md:h-24 rounded-full overflow-hidden bg-gradient-to-br from-[#D6A84B] to-[#8A6425] flex items-center justify-center border-4 border-[#D6A84B]/20 shadow-lg">
              <span className="text-2xl font-bold text-black">
                {artist.initials}
              </span>

              {artistImages[artist.id] && (
                <img
                  src={artistImages[artist.id]}
                  alt={`${artist.name} YouTube profile`}
                  loading="lazy"
                  className="absolute inset-0 w-full h-full object-cover"
                  onError={(event) => {
                    event.currentTarget.style.display = 'none';
                  }}
                />
              )}
            </div>

            <h3 className="mt-4 font-bold text-xs sm:text-sm text-gray-900 dark:text-yt-text group-hover:text-[#D6A84B] transition-colors">
              {artist.name}
            </h3>

            {artist.amharic && (
              <p className="mt-1 text-[10px] sm:text-xs text-gray-500 dark:text-yt-text-secondary">
                {artist.amharic}
              </p>
            )}

            <p className="mt-2 text-[10px] sm:text-xs text-gray-500 dark:text-yt-text-secondary">
              {artist.type === 'ministry'
                ? 'Worship Ministry'
                : 'Ethiopian Gospel'}
            </p>

            <span className="mt-3 inline-flex items-center justify-center gap-1 text-[10px] sm:text-xs font-semibold text-[#D6A84B]">
              <Youtube className="w-3 h-3 sm:w-4 sm:h-4" />
              {artist.directChannel ? 'YouTube Channel' : 'Find on YouTube'}
              <ExternalLink className="w-2.5 h-2.5 sm:w-3 sm:h-3" />
            </span>
          </a>
        ))}
      </div>
    </section>
  );
}
