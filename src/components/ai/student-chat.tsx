"use client";

import { useState } from "react";
import { studentAiChatbot, type StudentAIChatbotOutput } from "@/ai/flows/student-ai-chatbot";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { MessageSquare, Send, Image as ImageIcon, Loader2, User, Sparkles, BookOpen, List, GraduationCap } from "lucide-react";
import { ScrollArea } from "@/components/ui/scroll-area";
import Image from "next/image";

interface Message {
  role: "user" | "ai";
  introduction?: string;
  detailedNotes?: string;
  quickRecap?: string;
  content?: string; // For user messages or error fallbacks
  imageUrl?: string;
}

export function StudentChat() {
  const [messages, setMessages] = useState<Message[]>([
    { role: "ai", content: "Hi! I'm your Eco-Smart tutor. What subject are we mastering today? I'll provide full study notes followed by a quick 'some notes' recap." }
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [genImage, setGenImage] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMessage = input;
    setInput("");
    setMessages(prev => [...prev, { role: "user", content: userMessage }]);
    setIsLoading(true);

    try {
      const result: StudentAIChatbotOutput = await studentAiChatbot({
        question: userMessage,
        generateImage: genImage
      });

      setMessages(prev => [...prev, { 
        role: "ai", 
        introduction: result.introduction,
        detailedNotes: result.detailedNotes,
        quickRecap: result.quickRecap,
        imageUrl: result.imageUrl
      }]);
    } catch (error) {
      console.error(error);
      setMessages(prev => [...prev, { role: "ai", content: "My apologies, I encountered an error while processing your request. Could you try rephrasing?" }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Card className="flex flex-col h-[750px] border-none shadow-2xl overflow-hidden bg-white/90 backdrop-blur-md">
      <CardHeader className="border-b bg-primary text-white py-5 px-6">
        <CardTitle className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-white/20 p-2 rounded-lg">
              <GraduationCap className="text-accent" size={24} />
            </div>
            <div>
              <p className="text-lg font-bold leading-none">Academic Tutor</p>
              <p className="text-[10px] text-white/60 font-medium uppercase tracking-widest mt-1">Professional Study Flow</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-[9px] font-black uppercase tracking-tighter bg-accent text-primary px-2 py-0.5 rounded-sm">Step 1 & 2 Active</span>
          </div>
        </CardTitle>
      </CardHeader>

      <CardContent className="flex-1 p-0 bg-slate-50/50">
        <ScrollArea className="h-full px-6 py-8">
          <div className="space-y-10">
            {messages.map((msg, i) => (
              <div key={i} className={`flex gap-4 ${msg.role === "user" ? "flex-row-reverse" : ""}`}>
                <div className={`w-9 h-9 rounded-full flex items-center justify-center shrink-0 shadow-sm ${
                  msg.role === "user" ? "bg-slate-200 text-slate-600" : "bg-primary text-white"
                }`}>
                  {msg.role === "user" ? <User size={18} /> : <Sparkles size={18} />}
                </div>
                
                <div className={`space-y-5 flex-1 max-w-[85%] ${msg.role === "user" ? "items-end text-right" : ""}`}>
                  {/* Standard Message Content */}
                  {(msg.content || msg.introduction) && (
                    <div className={`p-4 rounded-2xl text-sm leading-relaxed shadow-sm ${
                      msg.role === "user" 
                        ? "bg-primary text-white rounded-tr-none" 
                        : "bg-white text-slate-800 rounded-tl-none border border-slate-100 font-medium italic"
                    }`}>
                      {msg.content || msg.introduction}
                    </div>
                  )}

                  {/* Structured AI Response: Step 1 & 2 */}
                  {msg.role === "ai" && msg.detailedNotes && (
                    <div className="space-y-6 animate-fade-in">
                      {/* Step 1: Detailed Notes */}
                      <Card className="border-l-4 border-l-primary border-t-0 border-r-0 border-b-0 shadow-sm bg-white overflow-hidden">
                        <CardHeader className="py-3 px-5 bg-primary/5">
                          <div className="flex items-center gap-2 text-primary font-bold text-[10px] uppercase tracking-widest">
                            <BookOpen size={14} /> Step 1: Comprehensive Study Notes
                          </div>
                        </CardHeader>
                        <CardContent className="py-5 px-6">
                          <div className="text-sm text-slate-700 leading-relaxed whitespace-pre-wrap font-sans">
                            {msg.detailedNotes}
                          </div>
                        </CardContent>
                      </Card>

                      {/* Step 2: Some Notes (Recap) */}
                      <Card className="border-l-4 border-l-emerald-500 border-t-0 border-r-0 border-b-0 shadow-sm bg-emerald-50/50 overflow-hidden">
                        <CardHeader className="py-3 px-5 bg-emerald-100/50">
                          <div className="flex items-center gap-2 text-emerald-700 font-bold text-[10px] uppercase tracking-widest">
                            <List size={14} /> Step 2: "Some Notes" Recap
                          </div>
                        </CardHeader>
                        <CardContent className="py-5 px-6">
                          <div className="text-sm text-emerald-900 leading-relaxed whitespace-pre-wrap font-medium">
                            {msg.quickRecap}
                          </div>
                        </CardContent>
                      </Card>
                    </div>
                  )}

                  {/* Image Asset */}
                  {msg.imageUrl && (
                    <div className="relative aspect-video w-full rounded-2xl overflow-hidden shadow-2xl border-4 border-white group mt-2">
                      <Image 
                        src={msg.imageUrl} 
                        alt="AI Visual Aid" 
                        fill 
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <div className="absolute inset-x-0 bottom-0 bg-black/60 backdrop-blur-sm p-3 text-[10px] text-white opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-2">
                        <ImageIcon size={12} /> Generated Study Diagram
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ))}
            
            {isLoading && (
              <div className="flex gap-4 animate-pulse">
                <div className="w-9 h-9 rounded-full bg-slate-200" />
                <div className="space-y-4 flex-1">
                  <div className="h-10 bg-slate-200 rounded-xl w-1/3" />
                  <div className="h-40 bg-slate-100 rounded-2xl w-full" />
                  <div className="h-24 bg-emerald-50 rounded-2xl w-full" />
                </div>
              </div>
            )}
          </div>
        </ScrollArea>
      </CardContent>

      <CardFooter className="border-t p-5 flex flex-col gap-4 bg-white">
        <div className="flex items-center justify-between w-full px-1">
          <div className="flex items-center gap-3">
            <Button 
              variant={genImage ? "default" : "outline"} 
              size="sm"
              onClick={() => setGenImage(!genImage)}
              className={`rounded-full h-8 px-4 text-[10px] font-bold uppercase tracking-wider transition-all duration-300 ${
                genImage ? "bg-accent border-accent text-white shadow-lg shadow-accent/30" : "text-slate-400 border-slate-200"
              }`}
            >
              <ImageIcon size={14} className="mr-2" />
              {genImage ? "Visualizer On" : "Add Visual Aid"}
            </Button>
            <div className="h-4 w-px bg-slate-200" />
            <span className="text-[9px] text-slate-400 font-bold uppercase tracking-widest">Automated Review Process</span>
          </div>
          <p className="text-[9px] text-slate-400 italic">28 pages of paper saved this session</p>
        </div>
        
        <form onSubmit={handleSubmit} className="flex gap-3 w-full">
          <Input 
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask a question to begin the mastering process..."
            className="flex-1 rounded-2xl bg-slate-100 border-none h-14 focus-visible:ring-primary shadow-inner text-sm px-6"
          />
          <Button 
            type="submit" 
            disabled={isLoading || !input.trim()} 
            className="h-14 w-14 rounded-2xl bg-primary hover:bg-primary/90 shadow-xl shadow-primary/20 transition-all hover:scale-105"
          >
            {isLoading ? <Loader2 className="animate-spin" size={24} /> : <Send size={24} />}
          </Button>
        </form>
      </CardFooter>
    </Card>
  );
}
