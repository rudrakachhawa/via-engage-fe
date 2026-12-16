"use client"
import { AuthCard } from "@/components/auth/auth-card";
import { AuthFooter } from "@/components/auth/auth-footer";
import { AuthHeader } from "@/components/auth/auth-header";

export default function LoginPage() {
  return (
    <div className="grid min-h-screen grid-rows-[auto_1fr] lg:grid-rows-1 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]">
      <AuthHeader />

      <main className="flex flex-col items-center justify-center px-5 py-12 md:px-10">
        <div className="w-full max-w-[400px]">
          <AuthCard />

          <AuthFooter />
        </div>
      </main>
    </div>
  );
}
