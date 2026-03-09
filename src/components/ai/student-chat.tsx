"use client";

import { useState } from "react";
import { studentAiChatbot, type StudentAIChatbotOutput } from "@/ai/flows/student-ai-chatbot";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { MessageSquare, Send, Image as ImageIcon, Loader2, User, Sparkles, BookOpen, List } from "lucide-react";
import { ScrollArea } from "@/components/ui/scroll-area";
import Image from "next/image";

interface Message {
  role: "user" | "ai";
  detailedNotes?: string;
  quickRecap?: string;
  content?: string; // For user messages or errors
  imageUrl?: string;
}

export function StudentChat() {
  const [messages, setMessages] = useState<Message[]>([
    { role: "ai", content: "Hi! I'm your Eco-Smart study assistant. Tell me what you're studying, and I'll generate detailed notes and a quick recap for you." }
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
        detailedNotes: result.detailedNotes,
        quickRecap: result.quickRecap,
        imageUrl: result.imageUrl
      }]);
    } catch (error) {
      console.error(error);
      setMessages(prev => [...prev, { role: "ai", content: "Sorry, I encountered an error. Please try again." }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Card className="flex flex-col h-[700px] border-none shadow-xl overflow-hidden bg-white/80 backdrop-blur">
      <CardHeader className="border-b bg-primary text-white py-4">
        <CardTitle className="text-lg flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Sparkles className="text-accent" />
            Eco AI Study Assistant
          </div>
          <span className="text-[10px] font-bold uppercase tracking-widest bg-white/20 px-2 py-1 rounded">Study Work Process</span>
        </CardTitle>
      </CardHeader>

      <CardContent className="flex-1 p-0 overflow-hidden bg-slate-50/30">
        <ScrollArea className="h-full p-6">
          <div className="space-y-8">
            {messages.map((msg, i) => (
              <div key={i} className={`flex gap-3 ${msg.role === "user" ? "flex-row-reverse" : ""}`}>
                <div className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 shadow-sm ${
                  msg.role === "user" ? "bg-slate-200 text-slate-600" : "bg-primary text-white"
                }`}>
                  {msg.role === "user" ? <User size={20} /> : <MessageSquare size={20} />}
                </div>
                
                <div className={`space-y-4 max-w-[85%] ${msg.role === "user" ? "items-end text-right" : ""}`}>
                  {msg.content && (
                    <div className={`p-4 rounded-2xl text-sm leading-relaxed shadow-sm ${
                      msg.role === "user" 
                        ? "bg-primary text-white rounded-tr-none" 
                        : "bg-white text-slate-800 rounded-tl-none border border-slate-100"
                    }`}>
                      {msg.content}
                    </div>
                  )}

                  {msg.role === "ai" && msg.detailedNotes && (
                    <div className="space-y-4">
                      {/* Part 1: Detailed Notes */}
                      <div className="bg-white border border-primary/10 rounded-2xl p-6 shadow-sm space-y-3">
                        <div className="flex items-center gap-2 text-primary font-bold text-xs uppercase tracking-wider border-b border-slate-100 pb-2">
                          <BookOpen size={14} /> Step 1: Detailed Study Notes
                        </div>
                        <div className="text-sm text-slate-700 leading-relaxed whitespace-pre-wrap">
                          {msg.detailedNotes}
                        </div>
                      </div>

                      {/* Part 2: Quick Recap */}
                      <div className="bg-emerald-50 border border-emerald-100 rounded-2xl p-6 shadow-sm space-y-3">
                        <div className="flex items-center gap-2 text-emerald-700 font-bold text-xs uppercase tracking-wider border-b border-emerald-100 pb-2">
                          <List size={14} /> Step 2: Quick Recap
                        </div>
                        <div className="text-sm text-emerald-900 leading-relaxed whitespace-pre-wrap">
                          {msg.quickRecap}
                        </div>
                      </div>
                    </div>
                  )}

                  {msg.imageUrl && (
                    <div className="relative aspect-video w-full rounded-2xl overflow-hidden shadow-xl border-4 border-white group">
                      <Image 
                        src={msg.imageUrl} 
                        alt="Generated educational visual" 
                        fill 
                        className="object-cover"
                      />
                      <div className="absolute inset-x-0 bottom-0 bg-black/50 p-2 text-[10px] text-white opacity-0 group-hover:opacity-100 transition-opacity">
                        AI Generated Study Visual
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="flex gap-3 animate-pulse">
                <div className="w-10 h-10 rounded-full bg-slate-200" />
                <div className="space-y-2 flex-1">
                  <div className="h-24 bg-slate-200 rounded-2xl w-full" />
                  <div className="h-16 bg-slate-100 rounded-2xl w-2/3" />
                </div>
              </div>
            )}
          </div>
        </ScrollArea>
      </CardContent>

      <CardFooter className="border-t p-4 flex flex-col gap-3 bg-white">
        <div className="flex items-center gap-2 w-full">
          <Button 
            variant={genImage ? "default" : "outline"} 
            size="sm"
            onClick={() => setGenImage(!genImage)}
            className={`rounded-full h-8 px-4 text-[10px] font-bold uppercase tracking-wider transition-all ${
              genImage ? "bg-accent border-accent text-white shadow-md shadow-accent/20" : "text-slate-400"
            }`}
          >
            <ImageIcon size={14} className="mr-2" />
            {genImage ? "Visual Aid Active" : "Add Visual Aid"}
          </Button>
          <div className="h-4 w-px bg-slate-200 mx-1" />
          <span className="text-[10px] text-slate-400 font-bold uppercase tracking-tighter">AI will provide Notes + Recap</span>
        </div>
        
        <form onSubmit={handleSubmit} className="flex gap-2 w-full">
          <Input 
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="What concept should we master today?"
            className="flex-1 rounded-xl bg-slate-100 border-none h-14 focus-visible:ring-primary shadow-inner"
          />
          <Button type="submit" disabled={isLoading} className="h-14 w-14 rounded-xl bg-primary hover:bg-primary/90 shadow-lg shadow-primary/20">
            {isLoading ? <Loader2 className="animate-spin" size={24} /> : <Send size={24} />}
          </Button>
        </form>
      </CardFooter>
    </Card>
  );
}
