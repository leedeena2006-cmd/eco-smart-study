
"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Leaf, FileText, Trees, Calculator, RefreshCcw } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export function PaperWasteCalc() {
  const [courses, setCourses] = useState(5);
  const [assignmentsPerCourse, setAssignments] = useState(10);
  
  // Logic: 1 assignment = 3 pages of notes + 2 pages of submission on average
  const totalPagesSaved = courses * assignmentsPerCourse * 5;
  const treesSaved = (totalPagesSaved / 8333).toFixed(4); // Avg 8.3k pages per tree
  
  return (
    <div className="space-y-6">
      <Card className="bg-gradient-to-br from-green-50 to-emerald-50 border-emerald-100 shadow-sm overflow-hidden">
        <CardHeader className="pb-2">
          <CardTitle className="text-sm font-medium flex items-center gap-2 text-emerald-700">
            <Leaf size={16} /> Digital Footprint
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex justify-between items-end">
            <div>
              <p className="text-3xl font-bold text-emerald-900">{totalPagesSaved}</p>
              <p className="text-xs text-emerald-600 font-medium">Pages saved this semester</p>
            </div>
            <FileText size={40} className="text-emerald-200" />
          </div>
          
          <div className="pt-2 border-t border-emerald-100/50 flex items-center gap-3">
            <div className="bg-emerald-100 p-2 rounded-lg text-emerald-700">
              <Trees size={20} />
            </div>
            <div>
              <p className="text-sm font-semibold text-emerald-900">{treesSaved} Trees</p>
              <p className="text-[10px] text-emerald-600 uppercase tracking-wider font-bold">Estimated Impact</p>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="border-none shadow-sm bg-white">
        <CardHeader className="pb-2">
          <CardTitle className="text-xs font-bold text-slate-400 uppercase tracking-widest flex items-center gap-2">
            <Calculator size={14} /> Eco Calculator
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-[10px] font-bold text-slate-500 uppercase">Courses</label>
              <Input 
                type="number" 
                value={courses} 
                onChange={(e) => setCourses(Number(e.target.value))}
                className="h-8 text-xs rounded-lg"
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-[10px] font-bold text-slate-500 uppercase">Tasks/Course</label>
              <Input 
                type="number" 
                value={assignmentsPerCourse} 
                onChange={(e) => setAssignments(Number(e.target.value))}
                className="h-8 text-xs rounded-lg"
              />
            </div>
          </div>
          <p className="text-[10px] text-slate-400 italic leading-tight">
            Digital learning saves ~5 pages per assignment (Notes + Drafts + Submission).
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
