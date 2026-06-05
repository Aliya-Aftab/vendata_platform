import LoginForm from "@/components/auth/login-form";
import Link from "next/link";
import { Database } from "lucide-react";

export default function LoginPage() {
  return (
    <div className="flex flex-col space-y-6 w-full max-w-md mx-auto p-6">
      <div className="flex flex-col space-y-2 text-center items-center">
        <Database className="h-10 w-10 text-blue-600 mb-2" />
        <h1 className="text-3xl font-bold tracking-tight text-slate-900">
          Welcome back
        </h1>
        <p className="text-sm text-slate-500">
          Enter your credentials to access your Vendata account
        </p>
      </div>
      
      <LoginForm />
      
      <p className="px-8 text-center text-sm text-slate-500">
        Don&apos;t have an account?{" "}
        <Link 
          href="/register" 
          className="font-medium text-blue-600 underline-offset-4 hover:underline"
        >
          Create one now
        </Link>
      </p>
    </div>
  );
}