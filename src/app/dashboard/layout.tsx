
import { SidebarNav } from "@/components/dashboard/sidebar-nav";
import { User, Bell, Search } from "lucide-react";
import { Input } from "@/components/ui/input";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // In a real app, this would come from a cookie or session.
  // For the demo, we use the URL path to infer role
  return (
    <div className="flex min-h-screen bg-background">
      {/* Sidebar - logic is inside to detect role via pathname */}
      <SidebarNav role="student" /> 

      <div className="flex-1 flex flex-col">
        {/* Top Header */}
        <header className="h-16 border-b bg-white/80 backdrop-blur sticky top-0 z-30 flex items-center justify-between px-8">
          <div className="flex items-center gap-4 w-96">
            <div className="relative w-full">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
              <Input 
                className="pl-10 bg-slate-100 border-none rounded-xl h-10 w-full" 
                placeholder="Search courses, files, quizzes..." 
              />
            </div>
          </div>

          <div className="flex items-center gap-6">
            <button className="relative text-slate-500 hover:text-primary transition-colors">
              <Bell size={20} />
              <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 text-white text-[10px] flex items-center justify-center rounded-full border-2 border-white">
                3
              </span>
            </button>
            <div className="h-8 w-px bg-slate-200" />
            <div className="flex items-center gap-3">
              <div className="text-right">
                <p className="text-sm font-bold leading-none">Alex Johnson</p>
                <p className="text-[10px] text-slate-500 uppercase font-bold tracking-tighter">Computer Science • Year 2</p>
              </div>
              <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-white shadow-md border-2 border-white">
                <User size={20} />
              </div>
            </div>
          </div>
        </header>

        {/* Dashboard Content */}
        <main className="p-8 flex-1 animate-fade-in">
          {children}
        </main>
      </div>
    </div>
  );
}
