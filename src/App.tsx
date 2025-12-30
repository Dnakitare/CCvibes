import { useState } from 'react';
import { SearchBar, Slideshow, AudioPlayer } from './components';
import { useMedia } from './hooks/useMedia';

function App() {
  const { images, audio, isLoading, error, search } = useMedia();
  const [isPlaying, setIsPlaying] = useState(false);

  const handleSearch = (query: string) => {
    search(query);
    setIsPlaying(true);
  };

  const togglePlayPause = () => {
    setIsPlaying((prev) => !prev);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 flex flex-col">
      {/* Header */}
      <header className="p-6 text-center">
        <h1 className="text-4xl font-bold text-white mb-2">
          CC<span className="text-indigo-400">vibes</span>
        </h1>
        <p className="text-white/60 mb-6">
          Mood-based slideshows with Creative Commons media
        </p>
        <div className="flex justify-center">
          <SearchBar onSearch={handleSearch} isLoading={isLoading} />
        </div>
      </header>

      {/* Error message */}
      {error && (
        <div className="mx-6 p-4 bg-red-500/20 border border-red-500/50 rounded-lg text-red-200 text-center">
          {error}
        </div>
      )}

      {/* Main content */}
      <main className="flex-1 flex flex-col lg:flex-row gap-6 p-6 min-h-0">
        {/* Slideshow area */}
        <div className="flex-1 min-h-[400px] lg:min-h-0">
          <Slideshow images={images} isPlaying={isPlaying} />
        </div>

        {/* Audio player sidebar */}
        <div className="w-full lg:w-80 shrink-0">
          <AudioPlayer
            tracks={audio}
            isPlaying={isPlaying}
            onPlayPause={togglePlayPause}
          />
        </div>
      </main>

      {/* Footer */}
      <footer className="p-4 text-center text-white/40 text-sm">
        Powered by{' '}
        <a
          href="https://openverse.org"
          target="_blank"
          rel="noopener noreferrer"
          className="text-indigo-400 hover:text-indigo-300"
        >
          Openverse
        </a>
        {' '}| All media is Creative Commons licensed
      </footer>
    </div>
  );
}

export default App;
