
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { GraduationCap, UserCog, HeartHandshake, ArrowRight, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

type Role = "student" | "teacher" | "parent";

export function RoleLogin() {
  const [role, setRole] = useState<Role>("student");
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    // Simulate login
    setTimeout(() => {
      router.push(`/dashboard/${role}`);
    }, 1000);
  };

  const roles = [
    { id: "student", label: "College Student", icon: GraduationCap, color: "bg-blue-100 text-blue-600" },
    { id: "teacher", label: "Teacher / Professor", icon: UserCog, color: "bg-teal-100 text-teal-600" },
    { id: "parent", label: "Parent / Guardian", icon: HeartHandshake, color: "bg-purple-100 text-purple-600" },
  ];

  return (
    <div className="grid gap-6">
      <div className="grid grid-cols-3 gap-4">
        {roles.map((r) => {
          const Icon = r.icon;
          return (
            <button
              key={r.id}
              onClick={() => setRole(r.id as Role)}
              className={cn(
                "flex flex-col items-center gap-2 p-4 rounded-xl border-2 transition-all hover:border-primary/50",
                role === r.id ? "border-primary bg-primary/5 ring-2 ring-primary/20" : "border-transparent bg-white shadow-sm"
              )}
            >
              <div className={cn("p-2 rounded-full", r.color)}>
                <Icon size={20} />
              </div>
              <span className="text-xs font-semibold text-center leading-tight">{r.label}</span>
            </button>
          );
        })}
      </div>

      <Card className="border-none shadow-xl bg-white/80 backdrop-blur">
        <CardHeader>
          <CardTitle className="text-xl">Login as {role.charAt(0).toUpperCase() + role.slice(1)}</CardTitle>
          <CardDescription>Enter your credentials to access your portal</CardDescription>
        </CardHeader>
        <form onSubmit={handleLogin}>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="id">User ID</Label>
              <Input id="id" placeholder="ECO-123456" required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <Input id="password" type="password" required />
            </div>
            <div className="flex items-center justify-between">
              <button type="button" className="text-sm text-primary hover:underline">Forgot Password?</button>
            </div>
          </CardContent>
          <CardFooter>
            <Button className="w-full font-semibold py-6 rounded-xl" disabled={isLoading}>
              {isLoading ? <Loader2 className="animate-spin mr-2" /> : <ArrowRight className="mr-2 h-4 w-4" />}
              Sign In to Portal
            </Button>
          </CardFooter>
        </form>
      </Card>
    </div>
  );
}
