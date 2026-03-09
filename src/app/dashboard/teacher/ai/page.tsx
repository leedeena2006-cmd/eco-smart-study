
"use client";

import { TeacherTools } from "@/components/ai/teacher-tools";

export default function TeacherAIPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-extrabold text-slate-900">Teacher AI Assistant</h1>
        <p className="text-slate-500">Automate content creation and focus on student interaction.</p>
      </div>
      
      <TeacherTools />
    </div>
  );
}
