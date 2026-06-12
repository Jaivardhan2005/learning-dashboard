import { Suspense } from "react";
import DashboardShell from "@/components/layout/DashboardShell";
import DashboardContent from "@/components/DashboardContent";
import DashboardSkeleton from "@/components/DashboardSkeleton";

export const dynamic = "force-dynamic";

export default function DashboardPage() {
  return (
    <DashboardShell>
      <Suspense fallback={<DashboardSkeleton />}>
        <DashboardContent />
      </Suspense>
    </DashboardShell>
  );
}
