
"use client";

import { StudentChat } from "@/components/ai/student-chat";

export default function StudentAIPage() {
  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div>
        <h1 className="text-3xl font-extrabold text-slate-900">Eco AI Assistant</h1>
        <p className="text-slate-500">Ask questions, generate diagrams, and study smarter without paper.</p>
      </div>
      
      <StudentChat />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="p-4 bg-emerald-50 rounded-2xl border border-emerald-100 space-y-2">
          <h3 className="font-bold text-emerald-800 text-sm">Study Tip</h3>
          <p className="text-xs text-emerald-600">You can ask the AI to "Explain photosynthesis with a diagram" and toggle the visual aid button for a customized illustration!</p>
        </div>
        <div className="p-4 bg-primary/5 rounded-2xl border border-primary/10 space-y-2">
          <h3 className="font-bold text-primary text-sm">Eco Saving</h3>
          <p className="text-xs text-slate-500">Using digital AI diagrams instead of printed handouts saves an estimated 20 sheets of paper per semester per student.</p>
        </div>
      </div>
    </div>
  );
}
