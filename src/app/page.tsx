
import { RoleLogin } from "@/components/auth/role-login";
import { Leaf, ShieldCheck, Zap } from "lucide-react";

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center p-6 bg-gradient-to-br from-[#EDF3F7] to-[#d8e7f1]">
      <div className="max-w-6xl w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        
        {/* Branding & Content */}
        <div className="space-y-8 animate-fade-in">
          <div className="flex items-center gap-2 text-primary">
            <div className="p-2 bg-primary rounded-lg text-white">
              <Leaf size={32} />
            </div>
            <h1 className="text-3xl font-bold tracking-tight">Eco-Smart Study</h1>
          </div>
          
          <div className="space-y-4">
            <h2 className="text-5xl font-extrabold text-slate-900 leading-tight">
              The Future of <span className="text-primary">Sustainable</span> Learning.
            </h2>
            <p className="text-xl text-slate-600 max-w-lg">
              Empowering students, teachers, and parents with digital tools that reduce paper waste and enhance educational outcomes.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-4">
            <div className="space-y-2">
              <div className="text-accent"><Zap size={24} /></div>
              <h3 className="font-bold">AI Powered</h3>
              <p className="text-sm text-slate-500">Smart notes & quiz generation.</p>
            </div>
            <div className="space-y-2">
              <div className="text-primary"><ShieldCheck size={24} /></div>
              <h3 className="font-bold">Secure</h3>
              <p className="text-sm text-slate-500">Role-based data protection.</p>
            </div>
            <div className="space-y-2">
              <div className="text-green-500"><Leaf size={24} /></div>
              <h3 className="font-bold">Eco-First</h3>
              <p className="text-sm text-slate-500">Save thousands of pages.</p>
            </div>
          </div>
        </div>

        {/* Auth Section */}
        <div className="w-full max-w-md mx-auto lg:ml-auto">
          <RoleLogin />
          <p className="mt-8 text-center text-sm text-slate-500">
            New to Eco-Smart? <button className="text-primary font-bold hover:underline">Register your campus</button>
          </p>
        </div>
      </div>
      
      <footer className="mt-12 text-slate-400 text-sm">
        &copy; 2024 Eco-Smart Study. Reducing paper footprints, one student at a time.
      </footer>
    </main>
  );
}
