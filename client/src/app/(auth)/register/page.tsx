import RegisterForm from "@/components/auth/register-form";
import Link from "next/link";
import { Database } from "lucide-react";

export default function RegisterPage() {
  return (
    <div className="flex flex-col space-y-6 w-full max-w-md mx-auto p-6">
      <div className="flex flex-col space-y-2 text-center items-center">
        <Database className="h-10 w-10 text-blue-600 mb-2" />
        <h1 className="text-3xl font-bold tracking-tight text-slate-900">
          Create an account
        </h1>
        <p className="text-sm text-slate-500">
          Join Vendata to start distributing digital assets today
        </p>
      </div>
      
      <RegisterForm />
      
      <p className="px-8 text-center text-sm text-slate-500">
        Already have an account?{" "}
        <Link 
          href="/login" 
          className="font-medium text-blue-600 underline-offset-4 hover:underline"
        >
          Sign in
        </Link>
      </p>
    </div>
  );
}