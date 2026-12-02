import React from 'react';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { AppProvider, useApp } from './context/AppContext';
import { AiExplorerPage } from './pages/AiExplorerPage';
import { DoaPage } from './pages/DoaPage';
import { HafalanPage } from './pages/HafalanPage';
import { HomePage } from './pages/HomePage';
import { JelajahPage } from './pages/JelajahPage';
import { JuzTajwidPage } from './pages/JuzTajwidPage';
import { PrayerTimesPage } from './pages/PrayerTimesPage';
import { QuranPage } from './pages/QuranPage';
import { SettingsPage } from './pages/SettingsPage';
import { TafsirPage } from './pages/TafsirPage';

const AppRouter: React.FC = () => {
  const { currentPath } = useApp();

  const renderPage = () => {
    const surahMatch = currentPath.match(/^\/surah\/(\d+)/);
    if (surahMatch) {
      return <QuranPage surahId={Number(surahMatch[1])} />;
    }
    if (currentPath === '/quran') {
      return <QuranPage />;
    }
    if (currentPath === '/explorer') {
      return <AiExplorerPage />;
    }
    const jelajahMatch = currentPath.match(/^\/jelajah\/([a-z0-9-]+)$/);
    if (jelajahMatch) {
      return <JelajahPage slug={jelajahMatch[1]} />;
    }
    if (currentPath === '/jelajah') {
      return <JelajahPage />;
    }
    if (currentPath === '/juz') {
      return <JuzTajwidPage initialTab="juz" />;
    }
    if (currentPath === '/tajwid') {
      return <JuzTajwidPage initialTab="tajwid" />;
    }
    if (currentPath === '/tafsir') {
      return <TafsirPage />;
    }
    if (currentPath === '/doa') {
      return <DoaPage />;
    }
    if (currentPath === '/hafalan') {
      return <HafalanPage />;
    }
    if (currentPath === '/jadwal-salat') {
      return <PrayerTimesPage />;
    }
    if (currentPath === '/pengaturan') {
      return <SettingsPage />;
    }
    return <HomePage />;
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <div className="flex-1">{renderPage()}</div>
      <Footer />
    </div>
  );
};

export default function App() {
  return (
    <AppProvider>
      <AppRouter />
    </AppProvider>
  );
}
