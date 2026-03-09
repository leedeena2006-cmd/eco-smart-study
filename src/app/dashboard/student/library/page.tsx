
"use client";

import { useState } from "react";
import { 
  FileText, 
  Search, 
  Download, 
  Eye, 
  FileCheck, 
  BookOpen, 
  MoreVertical,
  ArrowLeft,
  FileBadge
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";

interface Document {
  id: string;
  title: string;
  course: string;
  type: "Syllabus" | "Notes" | "Assignment";
  date: string;
  size: string;
  content: string;
}

const libraryDocs: Document[] = [
  {
    id: "syl-cs101",
    title: "CS101: Introduction to Programming Syllabus",
    course: "Computer Science 101",
    type: "Syllabus",
    date: "Sep 2024",
    size: "1.2 MB",
    content: "Course Objectives:\n1. Understand basic programming concepts.\n2. Master control structures.\n3. Implement data structures.\n\nGrading Policy:\n- Quizzes: 20%\n- Midterm: 30%\n- Final Project: 50%"
  },
  {
    id: "syl-ai202",
    title: "AI202: Artificial Intelligence Syllabus",
    course: "Artificial Intelligence",
    type: "Syllabus",
    date: "Oct 2024",
    size: "1.5 MB",
    content: "Week 1: History of AI\nWeek 2: Search Algorithms\nWeek 3: Neural Networks\n\nReference Books:\n- Russell & Norvig, 'Artificial Intelligence: A Modern Approach'"
  },
  {
    id: "notes-ml-01",
    title: "Machine Learning Fundamentals - Lecture 1 Notes",
    course: "Machine Learning",
    type: "Notes",
    date: "Oct 22, 2024",
    size: "2.4 MB",
    content: "Linear Regression:\n- Prediction: y = wx + b\n- Loss Function: Mean Squared Error\n- Optimization: Gradient Descent\n\nNotes: Always normalize features before training."
  },
  {
    id: "syl-cc303",
    title: "CC303: Cloud Infrastructure Syllabus",
    course: "Cloud Computing",
    type: "Syllabus",
    date: "Nov 2024",
    size: "1.1 MB",
    content: "Focus on AWS, Azure, and Google Cloud Platform.\nLabs include:\n- Setting up EC2 instances\n- S3 Bucket management\n- Serverless functions with Lambda"
  }
];

export default function LibraryPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedDoc, setSelectedDoc] = useState<Document | null>(null);
  const [activeTab, setActiveTab] = useState("all");

  const filteredDocs = libraryDocs.filter(doc => {
    const matchesSearch = doc.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                         doc.course.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesTab = activeTab === "all" || doc.type.toLowerCase() === activeTab.toLowerCase();
    return matchesSearch && matchesTab;
  });

  if (selectedDoc) {
    return (
      <div className="space-y-6 animate-fade-in">
        <Button 
          variant="ghost" 
          onClick={() => setSelectedDoc(null)} 
          className="group text-slate-500 hover:text-primary"
        >
          <ArrowLeft size={18} className="mr-2 group-hover:-translate-x-1 transition-transform" />
          Back to Library
        </Button>

        <Card className="border-none shadow-2xl overflow-hidden bg-white min-h-[70vh] flex flex-col">
          <CardHeader className="bg-slate-50 border-b p-6">
            <div className="flex justify-between items-start">
              <div className="space-y-1">
                <Badge variant="secondary" className="bg-primary/10 text-primary mb-2">
                  {selectedDoc.type}
                </Badge>
                <CardTitle className="text-2xl font-bold text-slate-900">{selectedDoc.title}</CardTitle>
                <CardDescription className="font-medium text-slate-500">{selectedDoc.course} • {selectedDoc.date}</CardDescription>
              </div>
              <div className="flex gap-2">
                <Button variant="outline" size="sm">
                  <Download size={16} className="mr-2" /> Download PDF
                </Button>
                <Button size="sm">
                  <FileCheck size={16} className="mr-2" /> Mark as Read
                </Button>
              </div>
            </div>
          </CardHeader>
          <CardContent className="flex-1 p-0">
            <ScrollArea className="h-[500px] w-full p-8">
              <div className="max-w-3xl mx-auto bg-white p-12 border shadow-sm min-h-[800px] rounded-sm font-serif leading-relaxed text-slate-800">
                <div className="border-b-2 border-primary/20 pb-4 mb-8">
                  <h1 className="text-3xl font-bold text-slate-900 mb-2">DIGITAL DOCUMENT</h1>
                  <p className="text-sm text-slate-500 italic">Eco-Smart Digital Library Content Viewer</p>
                </div>
                <div className="whitespace-pre-wrap text-lg">
                  {selectedDoc.content}
                </div>
                <div className="mt-24 pt-8 border-t border-slate-100 text-center text-slate-400 text-xs uppercase tracking-widest">
                  End of Document • Eco-Smart Study Platform
                </div>
              </div>
            </ScrollArea>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="space-y-8 animate-fade-in">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-900">Digital Library</h1>
          <p className="text-slate-500">Access your course materials without wasting a single sheet of paper.</p>
        </div>
        <div className="relative w-full md:w-80">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
          <Input 
            placeholder="Search documents..." 
            className="pl-10 rounded-xl bg-white border-slate-200"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
      </div>

      <Tabs defaultValue="all" className="w-full" onValueChange={setActiveTab}>
        <TabsList className="bg-slate-100 p-1 rounded-xl mb-6">
          <TabsTrigger value="all" className="rounded-lg px-6">All Files</TabsTrigger>
          <TabsTrigger value="syllabus" className="rounded-lg px-6">Syllabus</TabsTrigger>
          <TabsTrigger value="notes" className="rounded-lg px-6">Study Notes</TabsTrigger>
        </TabsList>

        <TabsContent value={activeTab} className="m-0">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredDocs.map((doc) => (
              <Card key={doc.id} className="group border-none shadow-sm hover:shadow-xl transition-all duration-300 bg-white overflow-hidden flex flex-col">
                <div className={`h-2 w-full ${doc.type === 'Syllabus' ? 'bg-primary' : 'bg-accent'}`} />
                <CardHeader className="pb-2">
                  <div className="flex justify-between items-start mb-2">
                    <div className={`p-2 rounded-lg ${doc.type === 'Syllabus' ? 'bg-primary/10 text-primary' : 'bg-accent/10 text-accent'}`}>
                      {doc.type === 'Syllabus' ? <FileBadge size={20} /> : <BookOpen size={20} />}
                    </div>
                    <Button variant="ghost" size="icon" className="h-8 w-8 text-slate-400">
                      <MoreVertical size={16} />
                    </Button>
                  </div>
                  <CardTitle className="text-lg font-bold group-hover:text-primary transition-colors line-clamp-2">
                    {doc.title}
                  </CardTitle>
                  <CardDescription className="text-xs font-bold uppercase tracking-tighter text-slate-400">
                    {doc.course}
                  </CardDescription>
                </CardHeader>
                <CardContent className="flex-1 space-y-4">
                  <div className="flex items-center gap-4 text-xs text-slate-500 font-medium">
                    <span className="flex items-center gap-1"><FileText size={14} /> {doc.size}</span>
                    <span className="flex items-center gap-1"><FileCheck size={14} /> {doc.date}</span>
                  </div>
                </CardContent>
                <div className="p-4 bg-slate-50 border-t flex gap-2">
                  <Button 
                    className="flex-1 rounded-lg h-9 text-xs font-bold" 
                    onClick={() => setSelectedDoc(doc)}
                  >
                    <Eye size={14} className="mr-2" /> Open File
                  </Button>
                  <Button variant="outline" size="icon" className="h-9 w-9 rounded-lg shrink-0">
                    <Download size={14} />
                  </Button>
                </div>
              </Card>
            ))}
            
            {filteredDocs.length === 0 && (
              <div className="col-span-full py-20 text-center space-y-4">
                <div className="bg-slate-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto text-slate-300">
                  <Search size={32} />
                </div>
                <div className="max-w-xs mx-auto">
                  <h3 className="text-lg font-bold text-slate-900">No documents found</h3>
                  <p className="text-sm text-slate-500">Try adjusting your search or filters to find what you're looking for.</p>
                </div>
              </div>
            )}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
