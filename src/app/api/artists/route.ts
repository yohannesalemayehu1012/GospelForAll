
import { NextResponse } from 'next/server';

const YOUTUBE_API_BASE = 'https://www.googleapis.com/youtube/v3';

type ArtistChannel = {
  id: string;
  channelId?: string;
  handle?: string;
};

const artistChannels: ArtistChannel[] = [
  // Ethiopian Protestant Gospel Artists

  {
    id: 'aster-abebe',
    handle: 'AsterAbebeOfficial',
  },
  {
    id: 'betty-tezera',
    channelId: 'UCxzv6XhDN3EOFBLMC-wPRoQ',
  },
  {
    id: 'teddy-tadesse',
    channelId: 'UCvdsJgE-Rvaix4JqOhyua3A',
  },
  {
    id: 'dawit-getachew',
    handle: 'dawitgetachewabreham',
  },
  {
    id: 'kalkidan-tilahun',
    channelId: 'UCacL8xPnqKTh2JqlqS8suVQ',
  },
  {
    id: 'samuel-negussie',
    channelId: 'UCw6Hr1m0lT08E_-5C7uRySw',
  },
  {
    id: 'yosef-kassa',
    channelId: 'UCWt8Ej4DEAZ0opLS5XgT2Tg',
  },
  {
    id: 'helina-dawit',
    channelId: 'UCbiCYbrTmR05KzcGaON57MA',
  },
  {
    id: 'azeb-hailu',
    handle: 'azebhailuofficial',
  },
  {
    id: 'betty-girma',
    handle: 'BettyGirmaofficial',
  },
  {
    id: 'tamagn-muluneh',
    handle: 'Tamagn',
  },
  {
    id: 'mesfin-gutu',
    handle: 'mesfingutuofficial',
  },
  {
    id: 'tibebu-workeye',
    channelId: 'UC0Wnph2uTUcANTEbDdo_e2A',
  },
  {
    id: 'meskerem-getu',
    channelId: 'UCkgguL7xat62xsgRxECjm7g',
  },
  {
    id: 'bereket-tesfaye',
    channelId: 'UCD7nsFzilv97R5Aguo41jyw',
  },

  // Gospel Ministries

  {
    id: 'cfw-worship',
    handle: 'CFWWORSHIPMINISTRY',
  },
  {
    id: 'kingdom-sound',
    handle: 'kingdomsoundministry',
  },
];

function getThumbnail(channel: any): string | null {
  return (
    channel?.snippet?.thumbnails?.high?.url ||
    channel?.snippet?.thumbnails?.medium?.url ||
    channel?.snippet?.thumbnails?.default?.url ||
    null
  );
}

export async function GET() {
  try {
    const apiKey = process.env.YOUTUBE_API_KEY;

    if (!apiKey) {
      return NextResponse.json(
        { error: 'YouTube API key is not configured.' },
        { status: 500 }
      );
    }

    const imageResults: Record<string, string> = {};

    // 1. Fetch channels using their channel IDs.
    const channelIdArtists = artistChannels.filter(
      (artist) => artist.channelId
    );

    if (channelIdArtists.length > 0) {
      const url = new URL(`${YOUTUBE_API_BASE}/channels`);

      url.searchParams.set('part', 'snippet');
      url.searchParams.set(
        'id',
        channelIdArtists
          .map((artist) => artist.channelId)
          .join(',')
      );
      url.searchParams.set('key', apiKey);

      const response = await fetch(url.toString(), {
        next: { revalidate: 86400 },
      });

      if (!response.ok) {
        console.error(
          'YouTube channel ID request failed:',
          response.status
        );
      } else {
        const data = await response.json();

        for (const channel of data.items || []) {
          const artist = channelIdArtists.find(
            (item) => item.channelId === channel.id
          );

          const thumbnail = getThumbnail(channel);

          if (artist && thumbnail) {
            imageResults[artist.id] = thumbnail;
          }
        }
      }
    }

    // 2. Fetch channels using their YouTube handles.
    const handleArtists = artistChannels.filter(
      (artist) => artist.handle
    );

    const handleResults = await Promise.all(
      handleArtists.map(async (artist) => {
        try {
          const url = new URL(`${YOUTUBE_API_BASE}/channels`);

          url.searchParams.set('part', 'snippet');
          url.searchParams.set('forHandle', artist.handle!);
          url.searchParams.set('key', apiKey);

          const response = await fetch(url.toString(), {
            next: { revalidate: 86400 },
          });

          if (!response.ok) {
            console.error(
              `YouTube request failed for ${artist.id}:`,
              response.status
            );
            return null;
          }

          const data = await response.json();
          const channel = data.items?.[0];

          const thumbnail = getThumbnail(channel);

          if (!thumbnail) {
            console.warn(
              `No thumbnail found for ${artist.id}`
            );
            return null;
          }

          return {
            id: artist.id,
            imageUrl: thumbnail,
          };
        } catch (error) {
          console.error(
            `Failed to fetch image for ${artist.id}:`,
            error
          );

          return null;
        }
      })
    );

    // 3. Combine successful image results.
    for (const result of handleResults) {
      if (result) {
        imageResults[result.id] = result.imageUrl;
      }
    }

    // 4. Return the images.
    return NextResponse.json(
      {
        artists: imageResults,
        total: Object.keys(imageResults).length,
        configured: artistChannels.length,
      },
      {
        headers: {
          'Cache-Control':
            'public, s-maxage=86400, stale-while-revalidate=3600',
        },
      }
    );
  } catch (error) {
    console.error('Artist image API error:', error);

    return NextResponse.json(
      { error: 'Failed to retrieve artist images.' },
      { status: 500 }
    );
  }
}
