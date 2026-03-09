
"use client";

import { useState } from "react";
import { studentAiChatbot, type StudentAIChatbotOutput } from "@/ai/flows/student-ai-chatbot";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { MessageSquare, Send, Image as ImageIcon, Loader2, User, Sparkles } from "lucide-react";
import { ScrollArea } from "@/components/ui/scroll-area";
import Image from "next/image";

interface Message {
  role: "user" | "ai";
  content: string;
  imageUrl?: string;
}

export function StudentChat() {
  const [messages, setMessages] = useState<Message[]>([
    { role: "ai", content: "Hi! I'm your Eco-Smart study assistant. Need help with a concept or want an educational diagram?" }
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
        content: result.answer,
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
    <Card className="flex flex-col h-[600px] border-none shadow-xl overflow-hidden bg-white/80 backdrop-blur">
      <CardHeader className="border-b bg-primary text-white py-4">
        <CardTitle className="text-lg flex items-center gap-2">
          <Sparkles className="text-accent" />
          Eco AI Study Assistant
        </CardTitle>
      </CardHeader>

      <CardContent className="flex-1 p-0 overflow-hidden">
        <ScrollArea className="h-full p-6">
          <div className="space-y-6">
            {messages.map((msg, i) => (
              <div key={i} className={`flex gap-3 ${msg.role === "user" ? "flex-row-reverse" : ""}`}>
                <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${
                  msg.role === "user" ? "bg-slate-200 text-slate-600" : "bg-primary/10 text-primary"
                }`}>
                  {msg.role === "user" ? <User size={16} /> : <MessageSquare size={16} />}
                </div>
                <div className={`space-y-3 max-w-[80%] ${msg.role === "user" ? "items-end" : ""}`}>
                  <div className={`p-4 rounded-2xl text-sm leading-relaxed ${
                    msg.role === "user" 
                      ? "bg-primary text-white rounded-tr-none" 
                      : "bg-slate-100 text-slate-800 rounded-tl-none"
                  }`}>
                    {msg.content}
                  </div>
                  {msg.imageUrl && (
                    <div className="relative aspect-video w-full rounded-xl overflow-hidden shadow-lg border-2 border-accent/20">
                      <Image 
                        src={msg.imageUrl} 
                        alt="Generated educational visual" 
                        fill 
                        className="object-cover"
                      />
                    </div>
                  )}
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="flex gap-3 animate-pulse">
                <div className="w-8 h-8 rounded-full bg-slate-100" />
                <div className="h-12 w-48 bg-slate-100 rounded-2xl" />
              </div>
            )}
          </div>
        </ScrollArea>
      </CardContent>

      <CardFooter className="border-t p-4 flex flex-col gap-3">
        <div className="flex items-center gap-2 w-full">
          <Button 
            variant={genImage ? "default" : "outline"} 
            size="sm"
            onClick={() => setGenImage(!genImage)}
            className={`rounded-full h-8 px-3 text-[10px] font-bold uppercase tracking-wider ${
              genImage ? "bg-accent border-accent text-white" : "text-slate-400"
            }`}
          >
            <ImageIcon size={14} className="mr-1" />
            {genImage ? "Image Generation Active" : "Enable Visual Aid"}
          </Button>
        </div>
        <form onSubmit={handleSubmit} className="flex gap-2 w-full">
          <Input 
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask about your studies..."
            className="flex-1 rounded-xl bg-slate-100 border-none h-12 focus-visible:ring-primary"
          />
          <Button type="submit" disabled={isLoading} className="h-12 w-12 rounded-xl bg-primary hover:bg-primary/90">
            {isLoading ? <Loader2 className="animate-spin" size={20} /> : <Send size={20} />}
          </Button>
        </form>
      </CardFooter>
    </Card>
  );
}
