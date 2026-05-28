import { auth } from "@/lib/auth";
import { redirect } from "next/navigation";
import Navbar from "@/components/navbar";

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await auth();
  if (!session) redirect("/login");

  return (
    <div className="min-h-screen bg-[#0c0a0e] text-white">
      <Navbar />
      <main className="ml-56 p-8 animate-[slide-up_0.3s_ease-out]">{children}</main>
    </div>
  );
}
