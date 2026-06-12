import DashboardShell from "@/components/layout/DashboardShell";
import DashboardSkeleton from "@/components/DashboardSkeleton";

export default function Loading() {
  return (
    <DashboardShell>
      <DashboardSkeleton />
    </DashboardShell>
  );
}
