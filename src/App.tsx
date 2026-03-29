import React from 'react';
import Navbar from './components/Navbar';
import AudioPlayer from './components/AudioPlayer';
import Hero from './components/Hero';
import ProgrammingGrid from './components/ProgrammingGrid';
import NewsFeed from './components/NewsFeed';
import Podcasts from './components/Podcasts';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <main className="flex-grow">
        <Hero />
        <ProgrammingGrid />
        <NewsFeed />
        <Podcasts />
      </main>

      <Footer />
      <AudioPlayer />
    </div>
  );
}
