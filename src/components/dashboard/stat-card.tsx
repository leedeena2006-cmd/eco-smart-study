
"use client";

import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";

interface StatCardProps {
  label: string;
  value: string;
  subValue?: string;
  icon: any;
  trend?: string;
  trendUp?: boolean;
  className?: string;
}

export function StatCard({ label, value, subValue, icon: Icon, trend, trendUp, className }: StatCardProps) {
  return (
    <Card className={cn("border-none shadow-sm hover:shadow-md transition-shadow", className)}>
      <CardContent className="p-6">
        <div className="flex justify-between items-start">
          <div className="space-y-2">
            <p className="text-xs font-bold text-slate-500 uppercase tracking-wider">{label}</p>
            <p className="text-3xl font-extrabold text-slate-900">{value}</p>
            {subValue && <p className="text-xs text-slate-400">{subValue}</p>}
            {trend && (
              <p className={cn("text-xs font-bold", trendUp ? "text-emerald-500" : "text-red-500")}>
                {trendUp ? "↑" : "↓"} {trend} <span className="text-slate-400 font-normal">vs last month</span>
              </p>
            )}
          </div>
          <div className="p-3 rounded-2xl bg-slate-100 text-slate-600">
            <Icon size={24} />
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
