
"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Clock, MapPin, User, Laptop } from "lucide-react";

interface ScheduleItem {
  id: string;
  day: string;
  time: string;
  subject: string;
  location: string;
  professor: string;
  type: "Lecture" | "Lab" | "Seminar" | "Online";
}

const schedule: ScheduleItem[] = [
  { id: "1", day: "Monday", time: "09:00 - 10:30", subject: "Artificial Intelligence", location: "Hall 402", professor: "Dr. Sarah Miller", type: "Lecture" },
  { id: "2", day: "Monday", time: "11:00 - 12:30", subject: "Cybersecurity Basics", location: "Hall 105", professor: "Prof. Robert Chen", type: "Lecture" },
  { id: "3", day: "Tuesday", time: "10:00 - 12:00", subject: "Cloud Computing Lab", location: "Lab B", professor: "Dr. Alan Grant", type: "Lab" },
  { id: "4", day: "Tuesday", time: "14:00 - 15:30", subject: "Software Engineering", location: "Hall 201", professor: "Dr. Sarah Miller", type: "Lecture" },
  { id: "5", day: "Wednesday", time: "09:00 - 11:00", subject: "Advanced ML", location: "Online / Zoom", professor: "Prof. Robert Chen", type: "Online" },
  { id: "6", day: "Thursday", time: "11:00 - 13:00", subject: "Database Systems", location: "Hall 303", professor: "Dr. Sarah Miller", type: "Seminar" },
  { id: "7", day: "Friday", time: "10:00 - 12:00", subject: "Ethics in Tech", location: "Hall 102", professor: "Dr. Alan Grant", type: "Lecture" },
];

const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"];

export default function TimetablePage() {
  return (
    <div className="space-y-8 animate-fade-in">
      <div>
        <h1 className="text-3xl font-extrabold text-slate-900">Weekly Timetable</h1>
        <p className="text-slate-500">Your personalized schedule for Fall Semester 2024.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
        {days.map((day) => (
          <div key={day} className="space-y-4">
            <h2 className="text-sm font-bold text-primary uppercase tracking-widest text-center py-2 bg-primary/5 rounded-lg border border-primary/10">
              {day}
            </h2>
            <div className="space-y-4">
              {schedule
                .filter((item) => item.day === day)
                .map((item) => (
                  <Card key={item.id} className="border-none shadow-sm hover:shadow-md transition-shadow bg-white overflow-hidden group">
                    <div className={cn(
                      "h-1 w-full",
                      item.type === "Lab" ? "bg-accent" : item.type === "Online" ? "bg-blue-400" : "bg-primary"
                    )} />
                    <CardContent className="p-4 space-y-3">
                      <div className="flex justify-between items-start">
                        <Badge variant="outline" className="text-[9px] font-bold uppercase py-0 px-1.5 h-4">
                          {item.type}
                        </Badge>
                        <span className="text-[10px] font-bold text-slate-400 flex items-center gap-1">
                          <Clock size={10} /> {item.time.split(" - ")[0]}
                        </span>
                      </div>
                      <h3 className="font-bold text-sm text-slate-900 leading-tight group-hover:text-primary transition-colors">
                        {item.subject}
                      </h3>
                      <div className="space-y-1.5">
                        <p className="text-[10px] text-slate-500 flex items-center gap-2">
                          <MapPin size={12} className="text-slate-400" /> {item.location}
                        </p>
                        <p className="text-[10px] text-slate-500 flex items-center gap-2">
                          <User size={12} className="text-slate-400" /> {item.professor}
                        </p>
                      </div>
                      {item.type === "Online" && (
                        <div className="pt-2">
                          <button className="w-full text-[10px] font-bold py-1.5 rounded bg-blue-50 text-blue-600 hover:bg-blue-100 transition-colors">
                            Launch Meeting
                          </button>
                        </div>
                      )}
                    </CardContent>
                  </Card>
                ))}
              {schedule.filter((item) => item.day === day).length === 0 && (
                <div className="py-12 text-center border-2 border-dashed border-slate-100 rounded-xl">
                  <p className="text-xs font-bold text-slate-300 uppercase italic">No Classes</p>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

import { cn } from "@/lib/utils";
