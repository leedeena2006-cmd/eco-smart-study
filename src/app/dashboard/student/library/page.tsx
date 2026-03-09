
"use client";

import { useState, useEffect, useRef } from "react";
import { 
  FileText, 
  Search, 
  Download, 
  Eye, 
  FileCheck, 
  BookOpen, 
  MoreVertical,
  ArrowLeft,
  FileBadge,
  Video,
  PlayCircle,
  PauseCircle,
  Clock,
  CheckCircle,
  Loader2,
  Volume2,
  Maximize
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Progress } from "@/components/ui/progress";
import { toast } from "@/hooks/use-toast";
import Image from "next/image";
import { cn } from "@/lib/utils";

interface Document {
  id: string;
  title: string;
  course: string;
  type: "Syllabus" | "Notes" | "Assignment" | "Video";
  date: string;
  size: string;
  content?: string;
  thumbnail?: string;
  duration?: string;
  videoUrl?: string;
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
    id: "vid-ai-01",
    title: "Understanding Neural Networks: Backpropagation",
    course: "Artificial Intelligence",
    type: "Video",
    date: "Oct 24, 2024",
    size: "145 MB",
    duration: "18:42",
    thumbnail: "https://picsum.photos/seed/vid1/800/450",
    videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4"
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
    id: "vid-cc-02",
    title: "Cloud Deployment Strategies: Blue/Green vs Canary",
    course: "Cloud Computing",
    type: "Video",
    date: "Oct 25, 2024",
    size: "210 MB",
    duration: "24:15",
    thumbnail: "https://picsum.photos/seed/vid2/800/450",
    videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4"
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
  const [downloadingId, setDownloadingId] = useState<string | null>(null);
  const [downloadProgress, setDownloadProgress] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [videoProgress, setVideoProgress] = useState(0);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    setIsPlaying(false);
    setVideoProgress(0);
  }, [selectedDoc]);

  const togglePlayback = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play().catch(err => {
          console.error("Playback failed", err);
        });
      }
      setIsPlaying(!isPlaying);
    }
  };

  const handleTimeUpdate = () => {
    if (videoRef.current) {
      const current = videoRef.current.currentTime;
      const duration = videoRef.current.duration;
      if (duration) {
        setVideoProgress((current / duration) * 100);
      }
    }
  };

  const filteredDocs = libraryDocs.filter(doc => {
    const matchesSearch = doc.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                         doc.course.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesTab = activeTab === "all" || 
                       (activeTab === "video" ? doc.type === "Video" : doc.type.toLowerCase() === activeTab.toLowerCase());
    return matchesSearch && matchesTab;
  });

  const handleDownload = (id: string) => {
    setDownloadingId(id);
    setDownloadProgress(0);
    
    const interval = setInterval(() => {
      setDownloadProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setDownloadingId(null);
          toast({
            title: "Download Complete",
            description: "File saved to your offline library.",
          });
          return 100;
        }
        return prev + 5;
      });
    }, 100);
  };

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
            <div className="flex flex-col md:flex-row justify-between items-start gap-4">
              <div className="space-y-1">
                <Badge variant="secondary" className="bg-primary/10 text-primary mb-2 uppercase tracking-widest text-[10px]">
                  {selectedDoc.type}
                </Badge>
                <CardTitle className="text-2xl font-bold text-slate-900">{selectedDoc.title}</CardTitle>
                <CardDescription className="font-medium text-slate-500">{selectedDoc.course} • {selectedDoc.date}</CardDescription>
              </div>
              <div className="flex gap-2">
                <Button 
                  variant="outline" 
                  size="sm" 
                  disabled={downloadingId === selectedDoc.id}
                  onClick={() => handleDownload(selectedDoc.id)}
                >
                  {downloadingId === selectedDoc.id ? (
                    <><Loader2 size={16} className="mr-2 animate-spin" /> {downloadProgress}%</>
                  ) : (
                    <><Download size={16} className="mr-2" /> Offline Access</>
                  )}
                </Button>
                <Button size="sm">
                  <FileCheck size={16} className="mr-2" /> Mark as Completed
                </Button>
              </div>
            </div>
          </CardHeader>
          <CardContent className="flex-1 p-0 flex flex-col items-center bg-slate-100">
            {selectedDoc.type === "Video" ? (
              <div className="w-full max-w-4xl p-8 space-y-6">
                <div className="relative aspect-video bg-black rounded-3xl overflow-hidden shadow-2xl group border-8 border-white">
                  <video 
                    ref={videoRef}
                    src={selectedDoc.videoUrl}
                    className={cn("w-full h-full object-cover", !isPlaying && "opacity-40")}
                    onTimeUpdate={handleTimeUpdate}
                    onEnded={() => setIsPlaying(false)}
                    onClick={togglePlayback}
                  />
                  
                  {!isPlaying && (
                    <div className="absolute inset-0 flex items-center justify-center bg-black/20 group-hover:bg-black/40 transition-colors">
                      <Button 
                        size="lg" 
                        onClick={togglePlayback}
                        className="h-20 w-20 rounded-full bg-primary/90 hover:bg-primary hover:scale-110 transition-all shadow-xl"
                      >
                        <PlayCircle size={40} />
                      </Button>
                    </div>
                  )}

                  <div className="absolute bottom-0 inset-x-0 p-6 bg-gradient-to-t from-black/90 to-transparent">
                    <div className="flex flex-col gap-4">
                      <div 
                        className="w-full h-1.5 bg-white/20 rounded-full overflow-hidden cursor-pointer group/progress"
                        onClick={(e) => {
                          const rect = e.currentTarget.getBoundingClientRect();
                          const x = e.clientX - rect.left;
                          const clickedPos = x / rect.width;
                          if (videoRef.current) {
                            videoRef.current.currentTime = clickedPos * videoRef.current.duration;
                          }
                        }}
                      >
                        <div 
                          className="h-full bg-primary transition-all duration-300 relative" 
                          style={{ width: `${videoProgress}%` }}
                        >
                          <div className="absolute right-0 top-1/2 -translate-y-1/2 h-3 w-3 bg-white rounded-full opacity-0 group-hover/progress:opacity-100 shadow-lg" />
                        </div>
                      </div>
                      
                      <div className="flex justify-between items-center text-white">
                        <div className="flex items-center gap-6">
                           <button onClick={togglePlayback} className="hover:text-primary transition-colors">
                              {isPlaying ? <PauseCircle size={24} /> : <PlayCircle size={24} />}
                           </button>
                           <div className="flex items-center gap-2">
                              <Volume2 size={20} className="text-white/60" />
                              <div className="w-16 h-1 bg-white/20 rounded-full">
                                <div className="w-3/4 h-full bg-white" />
                              </div>
                           </div>
                           <span className="text-xs font-mono font-bold">
                            {videoRef.current ? Math.floor(videoRef.current.currentTime / 60) : 0}:
                            {videoRef.current ? Math.floor(videoRef.current.currentTime % 60).toString().padStart(2, '0') : "00"} / {selectedDoc.duration}
                           </span>
                        </div>
                        <div className="flex items-center gap-4">
                           <Badge className="bg-white/20 backdrop-blur-md border-none text-[10px] font-black tracking-widest px-3">1080P HD</Badge>
                           <Maximize size={20} className="text-white/60 hover:text-white cursor-pointer" />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="bg-white p-6 rounded-2xl shadow-sm space-y-2 border border-slate-100">
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Instructor</p>
                    <p className="text-sm font-bold text-slate-900">Dr. Sarah Miller</p>
                  </div>
                  <div className="bg-white p-6 rounded-2xl shadow-sm space-y-2 border border-slate-100">
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Released</p>
                    <p className="text-sm font-bold text-slate-900">{selectedDoc.date}</p>
                  </div>
                  <div className="bg-white p-6 rounded-2xl shadow-sm space-y-2 border border-slate-100">
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Status</p>
                    <p className="text-sm font-bold text-emerald-600 flex items-center gap-2">
                      <CheckCircle size={14} /> Synced Offline
                    </p>
                  </div>
                </div>

                <Card className="border-none shadow-sm bg-primary/5">
                  <CardContent className="p-6">
                    <h4 className="text-sm font-bold text-primary mb-2 uppercase tracking-tight">Lecture Summary</h4>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      In this session, we dive deep into the mathematical foundations of backpropagation. 
                      You'll learn how gradient descent is applied across multiple layers of a neural network 
                      to minimize error functions effectively. Recommended for exam preparation.
                    </p>
                  </CardContent>
                </Card>
              </div>
            ) : (
              <ScrollArea className="h-[600px] w-full p-8">
                <div className="max-w-3xl mx-auto bg-white p-12 border shadow-sm min-h-[800px] rounded-sm font-serif leading-relaxed text-slate-800">
                  <div className="border-b-2 border-primary/20 pb-4 mb-8">
                    <h1 className="text-3xl font-bold text-slate-900 mb-2 uppercase tracking-tight">DIGITAL DOCUMENT</h1>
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
            )}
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
          <TabsTrigger value="video" className="rounded-lg px-6">Video Lectures</TabsTrigger>
        </TabsList>

        <TabsContent value={activeTab} className="m-0">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredDocs.map((doc) => (
              <Card key={doc.id} className="group border-none shadow-sm hover:shadow-xl transition-all duration-300 bg-white overflow-hidden flex flex-col">
                <div className={`h-2 w-full ${
                  doc.type === 'Syllabus' ? 'bg-primary' : 
                  doc.type === 'Video' ? 'bg-accent' : 'bg-emerald-500'
                }`} />
                <CardHeader className="pb-2">
                  <div className="flex justify-between items-start mb-2">
                    <div className={`p-2 rounded-lg ${
                      doc.type === 'Syllabus' ? 'bg-primary/10 text-primary' : 
                      doc.type === 'Video' ? 'bg-accent/10 text-accent' : 'bg-emerald-100 text-emerald-600'
                    }`}>
                      {doc.type === 'Syllabus' ? <FileBadge size={20} /> : 
                       doc.type === 'Video' ? <Video size={20} /> : <BookOpen size={20} />}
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
                  {doc.type === 'Video' && doc.thumbnail && (
                    <div className="relative aspect-video rounded-xl overflow-hidden mb-2 group-hover:ring-2 ring-accent transition-all">
                      <Image src={doc.thumbnail} alt="Thumbnail" fill className="object-cover" />
                      <div className="absolute inset-0 bg-black/20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                        <PlayCircle className="text-white" size={32} />
                      </div>
                    </div>
                  )}
                  <div className="flex items-center gap-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                    <span className="flex items-center gap-1">
                      {doc.type === 'Video' ? <Clock size={12} /> : <FileText size={12} />} 
                      {doc.type === 'Video' ? doc.duration : doc.size}
                    </span>
                    <span className="flex items-center gap-1">
                      <FileCheck size={12} /> {doc.date}
                    </span>
                  </div>
                </CardContent>
                <div className="p-4 bg-slate-50 border-t space-y-3">
                  {downloadingId === doc.id && (
                    <div className="space-y-1">
                      <div className="flex justify-between text-[9px] font-bold text-slate-400">
                        <span>DOWNLOADING OFFLINE...</span>
                        <span>{downloadProgress}%</span>
                      </div>
                      <Progress value={downloadProgress} className="h-1" />
                    </div>
                  )}
                  <div className="flex gap-2">
                    <Button 
                      className="flex-1 rounded-lg h-9 text-xs font-bold" 
                      onClick={() => setSelectedDoc(doc)}
                    >
                      <Eye size={14} className="mr-2" /> Open
                    </Button>
                    <Button 
                      variant="outline" 
                      size="icon" 
                      className="h-9 w-9 rounded-lg shrink-0"
                      onClick={() => handleDownload(doc.id)}
                      disabled={downloadingId === doc.id}
                    >
                      {downloadingId === doc.id ? <Loader2 size={14} className="animate-spin" /> : <Download size={14} />}
                    </Button>
                  </div>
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
