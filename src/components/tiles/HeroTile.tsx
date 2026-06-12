'use client';

import { Flame, TrendingUp } from 'lucide-react';
import GlowCard from '../ui/GlowCard';

interface HeroTileProps {
  userName?: string;
  streak?: number;
}

export default function HeroTile({ userName = 'Alex', streak = 12 }: HeroTileProps) {
  return (
    <GlowCard
      as="section"
      className="hero-tile"
      colSpan="col-span-full lg:col-span-2"
      rowSpan="row-span-2"
    >
      <div className="hero-tile__gradient" />
      <div className="hero-tile__content">
        <div className="hero-tile__greeting">
          <h1 className="hero-tile__title">
            Welcome back, <span className="hero-tile__name">{userName}</span> 👋
          </h1>
          <p className="hero-tile__subtitle">
            Keep up the great work! You&apos;re making excellent progress.
          </p>
        </div>

        <div className="hero-tile__stats">
          <div className="hero-tile__streak">
            <div className="hero-tile__streak-icon">
              <Flame className="hero-tile__flame" />
            </div>
            <div className="hero-tile__streak-info">
              <span className="hero-tile__streak-count">{streak}</span>
              <span className="hero-tile__streak-label">Day Streak</span>
            </div>
          </div>

          <div className="hero-tile__metric">
            <div className="hero-tile__metric-icon">
              <TrendingUp size={20} />
            </div>
            <div className="hero-tile__metric-info">
              <span className="hero-tile__metric-value">+23%</span>
              <span className="hero-tile__metric-label">This Week</span>
            </div>
          </div>
        </div>
      </div>
    </GlowCard>
  );
}
