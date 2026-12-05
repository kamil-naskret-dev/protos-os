import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { Suspense } from "react";
import { createClient } from "../../../../lib/supabase/server";
import { AuthSplitLayout } from "../../../../domains/auth/components/auth-split-layout";
import { UpdatePasswordForm } from "../../../../domains/auth/components/update-password-form";

export const metadata: Metadata = {
  title: "Nowe hasło",
};

export default async function ResetPasswordConfirmPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/reset-password?error=link_expired");
  }

  return (
    <AuthSplitLayout>
      <div className="space-y-6">
        <div className="space-y-1">
          <h1 className="text-2xl font-bold tracking-tight">Ustaw nowe hasło</h1>
          <p className="text-sm text-muted-foreground">Wprowadź nowe hasło dla swojego konta.</p>
        </div>
        <Suspense>
          <UpdatePasswordForm />
        </Suspense>
      </div>
    </AuthSplitLayout>
  );
}
