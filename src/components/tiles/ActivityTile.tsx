'use client';

import { useMemo } from 'react';
import { Activity } from 'lucide-react';
import GlowCard from '../ui/GlowCard';
import { generateActivityData } from '@/lib/utils';

export default function ActivityTile() {
  const activityData = useMemo(() => generateActivityData(), []);

  const intensityClasses = [
    'activity-cell--empty',
    'activity-cell--low',
    'activity-cell--medium',
    'activity-cell--high',
    'activity-cell--max',
  ];

  return (
    <GlowCard
      as="section"
      className="activity-tile"
      colSpan="col-span-full lg:col-span-2"
    >
      <div className="activity-tile__header">
        <div className="activity-tile__title-group">
          <Activity size={20} className="activity-tile__icon" />
          <h3 className="activity-tile__title">Learning Activity</h3>
        </div>
        <p className="activity-tile__subtitle">142 sessions in the last 20 weeks</p>
      </div>

      <div className="activity-tile__grid">
        {activityData.map((week, weekIdx) => (
          <div key={weekIdx} className="activity-tile__column">
            {week.map((intensity, dayIdx) => (
              <div
                key={`${weekIdx}-${dayIdx}`}
                className={`activity-cell ${intensityClasses[intensity]}`}
                title={`${intensity} sessions`}
              />
            ))}
          </div>
        ))}
      </div>

      <div className="activity-tile__legend">
        <span className="activity-tile__legend-label">Less</span>
        {[0, 1, 2, 3, 4].map((level) => (
          <div
            key={level}
            className={`activity-cell activity-cell--legend ${intensityClasses[level]}`}
          />
        ))}
        <span className="activity-tile__legend-label">More</span>
      </div>
    </GlowCard>
  );
}
