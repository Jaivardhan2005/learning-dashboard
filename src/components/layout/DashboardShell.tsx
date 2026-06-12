import type { ReactNode } from 'react';

interface DashboardShellProps {
  children: ReactNode;
}

export default function DashboardShell({ children }: DashboardShellProps) {
  return (
    <main className="dashboard-shell">
      <div className="dashboard-shell__content">
        {children}
      </div>
    </main>
  );
}
