const ALBUM_ID = 1841486100
const LOOKUP_URL = `https://itunes.apple.com/lookup?id=${ALBUM_ID}&entity=song&country=se`

export type Track = {
  id: number
  title: string
  artist: string
  src: string
  link: string
}

type ItunesTrack = {
  wrapperType: "track"
  trackId: number
  trackName: string
  artistName: string
  trackNumber: number
  previewUrl: string
  trackViewUrl: string
}

type ItunesResult = { wrapperType: string; previewUrl?: string }

const isPlayableTrack = (result: ItunesResult): result is ItunesTrack =>
  result.wrapperType === "track" && Boolean(result.previewUrl)

export const fetchAlbumTracks = async (): Promise<Track[]> => {
  const response = await fetch(LOOKUP_URL)
  if (!response.ok) throw new Error(`iTunes svarade ${response.status}`)

  const data: { results: ItunesResult[] } = await response.json()

  return data.results
    .filter(isPlayableTrack)
    .sort((a, b) => a.trackNumber - b.trackNumber)
    .map((track) => ({
      id: track.trackId,
      title: track.trackName,
      artist: track.artistName,
      src: track.previewUrl,
      link: track.trackViewUrl,
    }))
}
