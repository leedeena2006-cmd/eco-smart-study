
"use client";

import { Bar, BarChart, CartesianGrid, XAxis, YAxis, ResponsiveContainer } from "recharts";
import {
  ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  ChartLegend,
  ChartLegendContent,
} from "@/components/ui/chart";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Trees } from "lucide-react";

const chartData = [
  { month: "September", saved: 240, used: 80 },
  { month: "October", saved: 380, used: 45 },
  { month: "November", saved: 420, used: 30 },
  { month: "December", saved: 510, used: 15 },
];

const chartConfig = {
  saved: {
    label: "Paper Saved (Digital)",
    color: "hsl(var(--primary))",
  },
  used: {
    label: "Paper Used (Print)",
    color: "hsl(var(--accent))",
  },
} satisfies ChartConfig;

export function EcoImpactChart() {
  return (
    <Card className="border-none shadow-sm bg-white overflow-hidden">
      <CardHeader className="pb-4">
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="text-lg font-bold">Sustainability Trends</CardTitle>
            <CardDescription>Monthly paper consumption vs. digital savings</CardDescription>
          </div>
          <div className="p-2 bg-emerald-100 rounded-lg text-emerald-700">
            <Trees size={20} />
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className="h-[300px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData}>
              <CartesianGrid vertical={false} strokeDasharray="3 3" opacity={0.1} />
              <XAxis
                dataKey="month"
                tickLine={false}
                tickMargin={10}
                axisLine={false}
                tickFormatter={(value) => value.slice(0, 3)}
              />
              <YAxis hide />
              <ChartTooltip content={<ChartTooltipContent />} />
              <ChartLegend content={<ChartLegendContent />} />
              <Bar 
                dataKey="saved" 
                fill="var(--color-saved)" 
                radius={[4, 4, 0, 0]} 
                barSize={30}
              />
              <Bar 
                dataKey="used" 
                fill="var(--color-used)" 
                radius={[4, 4, 0, 0]} 
                barSize={30}
              />
            </BarChart>
          </ResponsiveContainer>
        </ChartContainer>
        <div className="mt-6 p-4 bg-emerald-50 rounded-2xl border border-emerald-100 flex items-center gap-4">
          <div className="h-10 w-10 rounded-full bg-emerald-500 flex items-center justify-center text-white font-bold">
            92%
          </div>
          <div>
            <p className="text-sm font-bold text-emerald-900">Efficiency Peak</p>
            <p className="text-xs text-emerald-700">You've reached your lowest paper consumption in December.</p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
