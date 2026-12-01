import type { Metadata } from "next";
import Image from "next/image";
import { Card } from "@/components/ui/card";
import { LoginForm } from "@/components/admin/login-form";

export const metadata: Metadata = {
  title: "Admin login",
  robots: { index: false, follow: false },
};

export default function LoginPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-muted/40 p-4">
      <Card className="w-full max-w-sm gap-6 p-6">
        <div className="flex flex-col items-center gap-4 text-center">
          <div className="relative h-14 w-40">
            <Image
              src="/images/nbg-logo.png"
              alt="Logo"
              fill
              priority
              className="object-contain"
            />
          </div>
          <div className="flex flex-col gap-1">
            <h1 className="text-xl font-bold tracking-tight">Admin login</h1>
            <p className="text-sm text-muted-foreground">
              Sign in to manage your store.
            </p>
          </div>
        </div>

        <LoginForm />
      </Card>
    </div>
  );
}