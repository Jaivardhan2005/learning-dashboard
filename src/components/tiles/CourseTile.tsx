'use client';

import DynamicIcon from '../ui/DynamicIcon';
import ProgressBar from '../ui/ProgressBar';
import GlowCard from '../ui/GlowCard';
import type { Course } from '@/lib/supabase/types';

interface CourseTileProps {
  course: Course;
}

export default function CourseTile({ course }: CourseTileProps) {
  return (
    <GlowCard as="article" className="course-tile">
      <div className="course-tile__gradient" />
      <div className="course-tile__header">
        <div className="course-tile__icon-wrapper">
          <DynamicIcon name={course.icon_name} size={24} />
        </div>
        <span className="course-tile__badge">
          {course.progress >= 80 ? 'Almost Done' : course.progress >= 50 ? 'In Progress' : 'Getting Started'}
        </span>
      </div>
      <h3 className="course-tile__title">{course.title}</h3>
      <ProgressBar progress={course.progress} />
    </GlowCard>
  );
}
