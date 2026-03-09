
"use client";

import { useState, useEffect } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Coffee, Play, Pause, RotateCcw } from "lucide-react";
import { Progress } from "@/components/ui/progress";

export function StressRelief() {
  const [timeLeft, setTimeLeft] = useState(45 * 60);
  const [isActive, setIsActive] = useState(false);
  
  useEffect(() => {
    let interval: any = null;
    if (isActive && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft((time) => time - 1);
      }, 1000);
    } else if (timeLeft === 0) {
      setIsActive(false);
      alert("Time for a 10-minute eco-break! Relax your eyes.");
    }
    return () => clearInterval(interval);
  }, [isActive, timeLeft]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs < 10 ? "0" : ""}${secs}`;
  };

  const progress = (1 - timeLeft / (45 * 60)) * 100;

  return (
    <Card className="bg-primary text-white shadow-xl">
      <CardContent className="p-6">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <Coffee size={20} className="text-accent" />
            <span className="font-bold text-sm tracking-wide">STUDY FOCUS</span>
          </div>
          <span className="text-2xl font-mono font-bold">{formatTime(timeLeft)}</span>
        </div>
        
        <Progress value={progress} className="h-2 mb-6 bg-white/20" />
        
        <div className="flex gap-2">
          <Button 
            variant="secondary" 
            size="sm" 
            className="flex-1 bg-white/10 hover:bg-white/20 border-none text-white"
            onClick={() => setIsActive(!isActive)}
          >
            {isActive ? <Pause size={16} className="mr-2" /> : <Play size={16} className="mr-2" />}
            {isActive ? "Pause" : "Start Focus"}
          </Button>
          <Button 
            variant="ghost" 
            size="sm" 
            className="text-white hover:bg-white/10"
            onClick={() => {
              setIsActive(false);
              setTimeLeft(45 * 60);
            }}
          >
            <RotateCcw size={16} />
          </Button>
        </div>
        <p className="text-[10px] mt-4 opacity-70 text-center italic">
          "The greatest threat to our planet is the belief that someone else will save it."
        </p>
      </CardContent>
    </Card>
  );
}
