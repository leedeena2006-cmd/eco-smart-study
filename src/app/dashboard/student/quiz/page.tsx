
"use client";

import { useState } from "react";
import { 
  Trophy, 
  Brain, 
  Clock, 
  ChevronRight, 
  CheckCircle2, 
  XCircle,
  ArrowRight,
  RotateCcw,
  Star
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";

interface Question {
  id: number;
  question: string;
  options: string[];
  correct: number;
}

const quizData: Question[] = [
  {
    id: 1,
    question: "What is the primary goal of sustainable computing?",
    options: ["Maximize GPU output", "Reduce environmental impact", "Increase server size", "Ignore hardware recycling"],
    correct: 1,
  },
  {
    id: 2,
    question: "Which component of an AI system consumes the most energy?",
    options: ["Data Storage", "Model Training", "UI Rendering", "User Authentication"],
    correct: 1,
  },
  {
    id: 3,
    question: "What does 'Digital Soverignty' refer to in education?",
    options: ["Owning your data", "Using only paper", "Government control of Wi-Fi", "Buying more laptops"],
    correct: 0,
  },
];

export default function QuizPage() {
  const [step, setStep] = useState<"intro" | "playing" | "result">("intro");
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isConfirmed, setIsConfirmed] = useState(false);

  const startQuiz = () => {
    setStep("playing");
    setCurrentQuestion(0);
    setScore(0);
    setSelectedOption(null);
    setIsConfirmed(false);
  };

  const handleOptionSelect = (idx: number) => {
    if (isConfirmed) return;
    setSelectedOption(idx);
  };

  const confirmAnswer = () => {
    if (selectedOption === null) return;
    
    if (selectedOption === quizData[currentQuestion].correct) {
      setScore(s => s + 1);
    }
    setIsConfirmed(true);
  };

  const nextQuestion = () => {
    if (currentQuestion < quizData.length - 1) {
      setCurrentQuestion(c => c + 1);
      setSelectedOption(null);
      setIsConfirmed(false);
    } else {
      setStep("result");
    }
  };

  const progress = ((currentQuestion + 1) / quizData.length) * 100;

  if (step === "intro") {
    return (
      <div className="max-w-2xl mx-auto py-12 animate-fade-in">
        <Card className="border-none shadow-2xl bg-white overflow-hidden">
          <div className="h-2 bg-accent w-full" />
          <CardHeader className="text-center space-y-4 pt-10">
            <div className="w-20 h-20 bg-accent/10 rounded-full flex items-center justify-center mx-auto text-accent">
              <Brain size={40} />
            </div>
            <div>
              <CardTitle className="text-3xl font-extrabold text-slate-900">Eco-Smart Weekly Quiz</CardTitle>
              <CardDescription className="text-slate-500 font-medium pt-2">
                Test your knowledge on sustainable technology and earn points for your eco-rank.
              </CardDescription>
            </div>
          </CardHeader>
          <CardContent className="space-y-6 px-10">
            <div className="grid grid-cols-3 gap-4">
              <div className="text-center p-4 bg-slate-50 rounded-2xl border border-slate-100">
                <p className="text-xs font-bold text-slate-400 uppercase tracking-tighter mb-1">Questions</p>
                <p className="text-lg font-bold text-slate-900">{quizData.length}</p>
              </div>
              <div className="text-center p-4 bg-slate-50 rounded-2xl border border-slate-100">
                <p className="text-xs font-bold text-slate-400 uppercase tracking-tighter mb-1">Time</p>
                <p className="text-lg font-bold text-slate-900">5 Mins</p>
              </div>
              <div className="text-center p-4 bg-slate-50 rounded-2xl border border-slate-100">
                <p className="text-xs font-bold text-slate-400 uppercase tracking-tighter mb-1">Reward</p>
                <p className="text-lg font-bold text-accent">50 XP</p>
              </div>
            </div>
            
            <div className="space-y-3">
              <h4 className="text-sm font-bold text-slate-800">Study Process:</h4>
              <ul className="space-y-2">
                {[
                  "Read the question carefully",
                  "Select the most appropriate answer",
                  "Verify your choice to see instant feedback",
                  "Review incorrect answers at the end"
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-sm text-slate-600">
                    <CheckCircle2 size={16} className="text-emerald-500 shrink-0" /> {item}
                  </li>
                ))}
              </ul>
            </div>
          </CardContent>
          <CardFooter className="p-10 bg-slate-50/50 border-t">
            <Button onClick={startQuiz} className="w-full h-14 rounded-2xl bg-primary text-lg font-bold shadow-lg shadow-primary/20 hover:scale-[1.02] transition-transform">
              Start Evaluation <ChevronRight className="ml-2" />
            </Button>
          </CardFooter>
        </Card>
      </div>
    );
  }

  if (step === "playing") {
    const q = quizData[currentQuestion];
    return (
      <div className="max-w-2xl mx-auto py-12 animate-fade-in">
        <div className="mb-8 space-y-4">
          <div className="flex justify-between items-end">
            <div>
              <Badge className="bg-primary/10 text-primary border-none text-[10px] font-bold uppercase tracking-wider mb-2">
                Question {currentQuestion + 1} of {quizData.length}
              </Badge>
              <h2 className="text-2xl font-bold text-slate-900 leading-tight">
                {q.question}
              </h2>
            </div>
            <div className="text-right">
              <span className="text-xs font-bold text-slate-400 block mb-1">PROGRESS</span>
              <div className="w-24">
                <Progress value={progress} className="h-2" />
              </div>
            </div>
          </div>
        </div>

        <div className="grid gap-4">
          {q.options.map((opt, idx) => {
            const isCorrect = idx === q.correct;
            const isSelected = selectedOption === idx;
            
            let btnClass = "bg-white border-2 border-slate-100 text-slate-700 hover:border-primary/50";
            if (isSelected && !isConfirmed) btnClass = "border-primary bg-primary/5 text-primary ring-2 ring-primary/10";
            if (isConfirmed) {
              if (isCorrect) btnClass = "border-emerald-500 bg-emerald-50 text-emerald-700 ring-4 ring-emerald-100";
              else if (isSelected && !isCorrect) btnClass = "border-red-500 bg-red-50 text-red-700 ring-4 ring-red-100 opacity-80";
              else btnClass = "bg-white border-slate-50 text-slate-300 opacity-50";
            }

            return (
              <button
                key={idx}
                disabled={isConfirmed}
                onClick={() => handleOptionSelect(idx)}
                className={cn(
                  "w-full p-6 text-left rounded-2xl transition-all flex items-center justify-between group",
                  btnClass
                )}
              >
                <span className="font-bold text-lg">{opt}</span>
                {isConfirmed && isCorrect && <CheckCircle2 className="text-emerald-500" />}
                {isConfirmed && isSelected && !isCorrect && <XCircle className="text-red-500" />}
              </button>
            );
          })}
        </div>

        <div className="mt-10 flex justify-center">
          {!isConfirmed ? (
            <Button 
              size="lg" 
              onClick={confirmAnswer} 
              disabled={selectedOption === null}
              className="px-12 h-14 rounded-2xl font-bold"
            >
              Verify Answer
            </Button>
          ) : (
            <Button 
              size="lg" 
              onClick={nextQuestion} 
              className="px-12 h-14 rounded-2xl font-bold bg-accent hover:bg-accent/90"
            >
              {currentQuestion < quizData.length - 1 ? "Next Question" : "See Results"} <ArrowRight className="ml-2" />
            </Button>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto py-12 animate-fade-in">
      <Card className="border-none shadow-2xl bg-white text-center overflow-hidden">
        <div className="h-2 bg-emerald-500 w-full" />
        <CardHeader className="pt-12 pb-6">
          <div className="w-24 h-24 bg-emerald-100 rounded-full flex items-center justify-center mx-auto text-emerald-600 mb-6 border-4 border-white shadow-lg">
            <Trophy size={48} />
          </div>
          <CardTitle className="text-4xl font-extrabold text-slate-900">Assessment Complete!</CardTitle>
          <CardDescription className="text-lg font-bold text-primary pt-2 uppercase tracking-widest">
            Level Up: Sustainability Scout
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-8 px-10">
          <div className="grid grid-cols-2 gap-6">
            <div className="p-6 bg-slate-50 rounded-3xl border border-slate-100">
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2">Total Score</p>
              <p className="text-4xl font-black text-slate-900">
                {score} <span className="text-xl text-slate-300">/ {quizData.length}</span>
              </p>
            </div>
            <div className="p-6 bg-emerald-50 rounded-3xl border border-emerald-100">
              <p className="text-[10px] font-bold text-emerald-400 uppercase tracking-widest mb-2">Eco Points</p>
              <p className="text-4xl font-black text-emerald-600">+{score * 20}</p>
            </div>
          </div>

          <div className="flex justify-center gap-1">
            {[1, 2, 3, 4, 5].map((s) => (
              <Star 
                key={s} 
                size={24} 
                className={cn(
                  "transition-colors",
                  s <= (score / quizData.length) * 5 ? "fill-amber-400 text-amber-400" : "text-slate-200"
                )} 
              />
            ))}
          </div>

          <div className="p-4 bg-primary/5 rounded-2xl border border-primary/10">
            <p className="text-sm text-slate-600">
              Great work! You've mastered the basics of sustainable computing. Share your result to earn a bonus badge.
            </p>
          </div>
        </CardContent>
        <CardFooter className="p-10 bg-slate-50/50 flex flex-col sm:flex-row gap-4">
          <Button onClick={startQuiz} variant="outline" className="flex-1 h-12 rounded-xl font-bold border-slate-200">
            <RotateCcw size={16} className="mr-2" /> Try Again
          </Button>
          <Button className="flex-1 h-12 rounded-xl font-bold bg-primary hover:bg-primary/90">
            Download Certificate
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
}

import { cn } from "@/lib/utils";
