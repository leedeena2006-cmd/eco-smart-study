
"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Leaf, FileText, Trees } from "lucide-react";

export function PaperWasteCalc() {
  const pagesSaved = 1245;
  const treesSaved = (pagesSaved / 8333).toFixed(2); // Avg 8.3k pages per tree
  
  return (
    <Card className="bg-gradient-to-br from-green-50 to-emerald-50 border-emerald-100 shadow-sm overflow-hidden">
      <CardHeader className="pb-2">
        <CardTitle className="text-sm font-medium flex items-center gap-2 text-emerald-700">
          <Leaf size={16} /> Digital Footprint
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex justify-between items-end">
          <div>
            <p className="text-3xl font-bold text-emerald-900">{pagesSaved}</p>
            <p className="text-xs text-emerald-600 font-medium">Pages saved this semester</p>
          </div>
          <FileText size={40} className="text-emerald-200" />
        </div>
        
        <div className="pt-2 border-t border-emerald-100/50 flex items-center gap-3">
          <div className="bg-emerald-100 p-2 rounded-lg text-emerald-700">
            <Trees size={20} />
          </div>
          <div>
            <p className="text-sm font-semibold text-emerald-900">{treesSaved} Trees</p>
            <p className="text-[10px] text-emerald-600 uppercase tracking-wider font-bold">Total impact</p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
