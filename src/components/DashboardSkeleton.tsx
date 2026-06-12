import SkeletonTile from "./ui/SkeletonTile";

export default function DashboardSkeleton() {
  return (
    <div className="skeleton-grid" aria-busy="true" aria-label="Loading dashboard">
      <SkeletonTile colSpan="col-span-full lg:col-span-2" rowSpan="row-span-2" />
      <SkeletonTile />
      <SkeletonTile />
      <SkeletonTile />
      <SkeletonTile />
      <SkeletonTile colSpan="col-span-full lg:col-span-2" />
    </div>
  );
}
