"use client";

import type { Course } from "@/lib/supabase/types";
import BentoGrid from "./tiles/BentoGrid";
import HeroTile from "./tiles/HeroTile";
import CourseTile from "./tiles/CourseTile";
import ActivityTile from "./tiles/ActivityTile";

interface DashboardGridProps {
  courses: Course[];
}

export default function DashboardGrid({ courses }: DashboardGridProps) {
  return (
    <BentoGrid>
      <HeroTile />
      {courses.map((course) => (
        <CourseTile key={course.id} course={course} />
      ))}
      <ActivityTile />
    </BentoGrid>
  );
}
