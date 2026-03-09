
"use client";

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { 
  User, 
  Mail, 
  BookOpen, 
  Trophy, 
  Leaf, 
  Settings, 
  Bell, 
  ShieldCheck,
  Camera
} from "lucide-react";
import { Separator } from "@/components/ui/separator";

export default function StudentProfilePage() {
  const user = {
    name: "Alex Johnson",
    id: "ECO-2024-9981",
    email: "alex.j@university.edu",
    major: "Computer Science",
    year: "Year 2",
    ecoRank: "Emerald Scholar",
    ecoPoints: 2450,
    avatar: "https://picsum.photos/seed/eco2/200/200"
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-900">My Profile</h1>
          <p className="text-slate-500">Manage your digital identity and eco-achievements.</p>
        </div>
        <Button variant="outline" className="rounded-xl border-slate-200">
          <Settings size={18} className="mr-2" /> Account Settings
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column: Avatar & Basic Stats */}
        <div className="lg:col-span-1 space-y-6">
          <Card className="border-none shadow-sm overflow-hidden text-center bg-white">
            <div className="h-24 bg-primary" />
            <CardContent className="pt-0 -mt-12 pb-8">
              <div className="relative inline-block">
                <Avatar className="h-24 w-24 border-4 border-white shadow-xl mx-auto">
                  <AvatarImage src={user.avatar} />
                  <AvatarFallback>AJ</AvatarFallback>
                </Avatar>
                <button className="absolute bottom-0 right-0 p-1.5 bg-white rounded-full shadow-lg text-slate-500 hover:text-primary transition-colors border">
                  <Camera size={14} />
                </button>
              </div>
              <h2 className="text-xl font-bold mt-4 text-slate-900">{user.name}</h2>
              <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">{user.id}</p>
              
              <div className="mt-6 space-y-3">
                <Badge className="bg-emerald-100 text-emerald-700 border-none px-4 py-1">
                  <Leaf size={12} className="mr-2" /> {user.ecoRank}
                </Badge>
                <div className="flex justify-center gap-6 pt-2">
                  <div className="text-center">
                    <p className="text-lg font-bold text-slate-900">3.8</p>
                    <p className="text-[10px] text-slate-400 font-bold uppercase">GPA</p>
                  </div>
                  <div className="w-px h-8 bg-slate-100" />
                  <div className="text-center">
                    <p className="text-lg font-bold text-primary">85%</p>
                    <p className="text-[10px] text-slate-400 font-bold uppercase">Progress</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-none shadow-sm bg-primary text-white">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-bold flex items-center gap-2">
                <Trophy size={16} className="text-accent" /> Eco Achievements
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex justify-between items-center text-xs">
                <span className="opacity-80">Pages Saved</span>
                <span className="font-bold">1,240</span>
              </div>
              <div className="flex justify-between items-center text-xs">
                <span className="opacity-80">Trees Planted (Equiv)</span>
                <span className="font-bold">0.14</span>
              </div>
              <Separator className="bg-white/20" />
              <Button size="sm" className="w-full bg-accent text-primary hover:bg-accent/90 font-bold h-8 text-[10px]">
                View Full Eco-Report
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Right Column: Profile Details & Settings */}
        <div className="lg:col-span-2 space-y-8">
          <Card className="border-none shadow-sm bg-white">
            <CardHeader>
              <CardTitle className="text-lg font-bold">Personal Information</CardTitle>
              <CardDescription>Your registered academic details.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label className="text-xs font-bold text-slate-400 uppercase">Full Name</Label>
                  <div className="flex items-center gap-2 p-3 bg-slate-50 rounded-xl text-sm font-medium">
                    <User size={16} className="text-slate-400" /> {user.name}
                  </div>
                </div>
                <div className="space-y-2">
                  <Label className="text-xs font-bold text-slate-400 uppercase">Email Address</Label>
                  <div className="flex items-center gap-2 p-3 bg-slate-50 rounded-xl text-sm font-medium">
                    <Mail size={16} className="text-slate-400" /> {user.email}
                  </div>
                </div>
                <div className="space-y-2">
                  <Label className="text-xs font-bold text-slate-400 uppercase">Current Major</Label>
                  <div className="flex items-center gap-2 p-3 bg-slate-50 rounded-xl text-sm font-medium">
                    <BookOpen size={16} className="text-slate-400" /> {user.major}
                  </div>
                </div>
                <div className="space-y-2">
                  <Label className="text-xs font-bold text-slate-400 uppercase">Registration ID</Label>
                  <div className="flex items-center gap-2 p-3 bg-slate-50 rounded-xl text-sm font-medium font-mono">
                    <ShieldCheck size={16} className="text-slate-400" /> {user.id}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-none shadow-sm bg-white">
            <CardHeader>
              <CardTitle className="text-lg font-bold">Preferences</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between p-4 rounded-xl border border-slate-50 hover:bg-slate-50 transition-colors">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-blue-50 text-blue-500 rounded-lg"><Bell size={18} /></div>
                  <div>
                    <p className="text-sm font-bold">Push Notifications</p>
                    <p className="text-[10px] text-slate-400">Receive alerts for new assignments</p>
                  </div>
                </div>
                <Button size="sm" variant="ghost" className="text-primary font-bold">Enable</Button>
              </div>
              <div className="flex items-center justify-between p-4 rounded-xl border border-slate-50 hover:bg-slate-50 transition-colors">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-purple-50 text-purple-500 rounded-lg"><ShieldCheck size={18} /></div>
                  <div>
                    <p className="text-sm font-bold">Two-Factor Auth</p>
                    <p className="text-[10px] text-slate-400">Secure your academic records</p>
                  </div>
                </div>
                <Button size="sm" variant="ghost" className="text-slate-400">Configured</Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
