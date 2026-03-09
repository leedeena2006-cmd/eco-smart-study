
"use client";

import { useState } from "react";
import { teacherAIContentCreator, type TeacherAIContentCreatorOutput } from "@/ai/flows/teacher-ai-content-creator";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Sparkles, Loader2, BookOpen, ListChecks, FileText, Download } from "lucide-react";
import { ScrollArea } from "@/components/ui/scroll-area";

export function TeacherTools() {
  const [topic, setTopic] = useState("");
  const [content, setContent] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<TeacherAIContentCreatorOutput | null>(null);

  const handleGenerate = async () => {
    if (!topic.trim()) return;
    setIsLoading(true);
    try {
      const output = await teacherAIContentCreator({ topic, content });
      setResult(output);
    } catch (error) {
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      {/* Input Section */}
      <Card className="lg:col-span-1 h-fit border-none shadow-xl bg-white/80 backdrop-blur">
        <CardHeader>
          <CardTitle className="text-xl">Content Creator</CardTitle>
          <CardDescription>Generate study materials instantly with AI.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <label className="text-sm font-bold text-slate-600">Topic</label>
            <Input 
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              placeholder="e.g. Quantum Computing Basics"
              className="rounded-xl bg-slate-50"
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-bold text-slate-600">Detailed Context (Optional)</label>
            <Textarea 
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="Paste lecture snippets or key points here..."
              className="min-h-[150px] rounded-xl bg-slate-50"
            />
          </div>
          <Button 
            onClick={handleGenerate} 
            disabled={isLoading || !topic}
            className="w-full h-12 rounded-xl bg-primary hover:bg-primary/90"
          >
            {isLoading ? <Loader2 className="animate-spin mr-2" /> : <Sparkles className="mr-2" />}
            Generate Materials
          </Button>
        </CardContent>
      </Card>

      {/* Result Section */}
      <Card className="lg:col-span-2 border-none shadow-xl min-h-[500px] flex flex-col bg-white/80 backdrop-blur overflow-hidden">
        {result ? (
          <Tabs defaultValue="notes" className="flex flex-col h-full">
            <CardHeader className="p-0 border-b">
              <TabsList className="w-full h-14 bg-transparent p-0 rounded-none border-b">
                <TabsTrigger value="notes" className="flex-1 h-full rounded-none data-[state=active]:bg-primary/5 data-[state=active]:border-b-2 data-[state=active]:border-primary transition-none">
                  <FileText size={16} className="mr-2" /> Study Notes
                </TabsTrigger>
                <TabsTrigger value="quiz" className="flex-1 h-full rounded-none data-[state=active]:bg-primary/5 data-[state=active]:border-b-2 data-[state=active]:border-primary transition-none">
                  <ListChecks size={16} className="mr-2" /> Quiz Bank
                </TabsTrigger>
                <TabsTrigger value="guide" className="flex-1 h-full rounded-none data-[state=active]:bg-primary/5 data-[state=active]:border-b-2 data-[state=active]:border-primary transition-none">
                  <BookOpen size={16} className="mr-2" /> Study Guide
                </TabsTrigger>
              </TabsList>
            </CardHeader>

            <ScrollArea className="flex-1">
              <div className="p-8">
                <TabsContent value="notes" className="m-0 focus-visible:ring-0">
                  <div className="prose prose-slate max-w-none">
                    <h2 className="text-2xl font-bold mb-4">{topic} Notes</h2>
                    <div className="whitespace-pre-wrap leading-relaxed text-slate-700">
                      {result.notes}
                    </div>
                  </div>
                </TabsContent>
                
                <TabsContent value="quiz" className="m-0 focus-visible:ring-0">
                  <div className="space-y-6">
                    <h2 className="text-2xl font-bold mb-4">Assessment Questions</h2>
                    {result.quiz.map((q, idx) => (
                      <div key={idx} className="p-4 rounded-xl border border-slate-100 bg-slate-50 space-y-3">
                        <p className="font-bold text-slate-800">Q{idx + 1}: {q.question}</p>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                          {q.options.map((opt, oIdx) => (
                            <div key={oIdx} className={`p-3 rounded-lg border text-sm ${
                              opt === q.answer ? "border-emerald-200 bg-emerald-50 text-emerald-800" : "bg-white text-slate-500"
                            }`}>
                              {opt} {opt === q.answer && "✓"}
                            </div>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </TabsContent>

                <TabsContent value="guide" className="m-0 focus-visible:ring-0">
                  <div className="prose prose-slate max-w-none">
                    <h2 className="text-2xl font-bold mb-4">Resource Roadmap</h2>
                    <div className="whitespace-pre-wrap leading-relaxed text-slate-700">
                      {result.studyGuide}
                    </div>
                  </div>
                </TabsContent>
              </div>
            </ScrollArea>
            
            <div className="p-4 border-t bg-slate-50 flex justify-between items-center">
              <span className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">Powered by Eco-Smart AI</span>
              <Button size="sm" variant="outline" className="rounded-xl border-slate-200">
                <Download size={14} className="mr-2" /> Export as PDF
              </Button>
            </div>
          </Tabs>
        ) : (
          <div className="flex-1 flex flex-col items-center justify-center p-12 text-center space-y-4">
            <div className="p-4 bg-slate-100 rounded-full text-slate-300">
              <Sparkles size={48} />
            </div>
            <div className="max-w-xs">
              <h3 className="text-lg font-bold text-slate-900">Ready to build?</h3>
              <p className="text-sm text-slate-500">Enter a topic and some context to generate world-class educational resources in seconds.</p>
            </div>
          </div>
        )}
      </Card>
    </div>
  );
}
