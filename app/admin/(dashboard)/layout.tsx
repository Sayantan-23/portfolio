import { AdminShell } from "@/components/admin/shell";

// A static frame: the admin renders in the browser and reads everything from /api/admin.
export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return <AdminShell>{children}</AdminShell>;
}
