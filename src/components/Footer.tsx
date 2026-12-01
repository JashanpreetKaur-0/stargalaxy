import React from 'react';
import { DataSourceInfo } from '../types/moment';

interface FooterProps {
  dataSourceInfo: DataSourceInfo;
}

export const Footer: React.FC<FooterProps> = ({ dataSourceInfo }) => {
  return (
    <footer className="relative z-10 border-t border-white/10 py-12 px-6 sm:px-8">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div>
          <p className="text-sm font-medium tracking-[0.22em] uppercase text-white">STARSPACE</p>
          <p className="mt-1.5 text-xs text-muted-foreground">
            Shooting Star Moments — Where little moments become stars.
          </p>
          <p className="mt-1 text-[11px] text-white/45">
            {dataSourceInfo.mode === 'api'
              ? `API Connected: ${dataSourceInfo.apiBaseUrl}`
              : 'Frontend Preview Mode (mock dataset + localStorage; set VITE_API_BASE_URL for backend)'}
          </p>
        </div>

        <nav aria-label="Footer Navigation" className="flex flex-wrap gap-6 text-xs text-white/70">
          <a href="#home" className="hover:text-white transition-colors">
            Home
          </a>
          <a href="#explore-sky" className="hover:text-white transition-colors">
            Explore Sky
          </a>
          <a href="#our-stories" className="hover:text-white transition-colors">
            Our Stories
          </a>
          <a href="#my-moments" className="hover:text-white transition-colors">
            My Moments
          </a>
          <a href="#daily-replay" className="hover:text-white transition-colors">
            Daily Replay
          </a>
          <a href="#about" className="hover:text-white transition-colors">
            About
          </a>
        </nav>
      </div>
    </footer>
  );
};
