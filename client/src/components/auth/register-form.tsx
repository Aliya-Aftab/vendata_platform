"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Card } from "../ui/card";
import { Input } from "../ui/input";
import { Button } from "../ui/button";
import { apiClient } from "@/lib/api/client";
import { toast } from "sonner";
import { Eye, EyeOff } from "lucide-react"; // Imported the toggle icons

function RegisterForm() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false); // New state for password visibility

  async function handleOnSubmit(event: React.FormEvent) {
    event.preventDefault();
    setLoading(true);

    try {
      const res = await apiClient.post("/api/auth/register", {
        name,
        email,
        password,
      });

      if (res?.data?.ok) {
        toast.success(
          res?.data?.message || "Account created. Please log in..."
        );
        router.push("/login");
        router.refresh();
      }
    } catch (e) {
      console.log(e);
      toast.error("Failed to create account. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <Card className="bg-white border border-slate-200 shadow-xl rounded-2xl p-8 max-w-md w-full mx-auto">
      
      <div className="mb-8 text-center space-y-2">
        <h2 className="text-3xl font-extrabold tracking-tight text-slate-900">
          Create an account
        </h2>
        <p className="text-sm text-slate-500 font-medium">
          Enter your details to get started
        </p>
      </div>

      <form onSubmit={handleOnSubmit} className="space-y-5">
        <fieldset className="space-y-2">
          <label className="text-sm font-semibold text-slate-900">Full Name</label>
          <Input
            required
            autoComplete="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="h-11 border-slate-200 bg-slate-50/50 text-[15px] placeholder:text-slate-400 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 rounded-xl transition-colors"
            placeholder="John Doe"
          />
        </fieldset>

        <fieldset className="space-y-2">
          <label className="text-sm font-semibold text-slate-900">Email Address</label>
          <Input
            required
            type="email"
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="h-11 border-slate-200 bg-slate-50/50 text-[15px] placeholder:text-slate-400 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 rounded-xl transition-colors"
            placeholder="you@example.com"
          />
        </fieldset>

        <fieldset className="space-y-2">
          <label className="text-sm font-semibold text-slate-900">
            Password
          </label>
          <div className="relative">
            <Input
              required
              type={showPassword ? "text" : "password"}
              autoComplete="new-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="h-11 border-slate-200 bg-slate-50/50 text-[15px] placeholder:text-slate-400 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 rounded-xl transition-colors pr-10"
              placeholder="••••••••"
            />
            {/* The Toggle Button */}
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition-colors focus:outline-none"
              aria-label={showPassword ? "Hide password" : "Show password"}
            >
              {showPassword ? (
                <EyeOff className="h-5 w-5" />
              ) : (
                <Eye className="h-5 w-5" />
              )}
            </button>
          </div>
        </fieldset>

        <Button
          disabled={loading}
          className="h-11 w-full bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-xl shadow-sm transition-colors mt-2 text-base"
        >
          {loading ? "Creating..." : "Create Account"}
        </Button>
      </form>
    </Card>
  );
}

export default RegisterForm;