import { LoginForm } from "@/components/auth/AuthForms";
import { ThemeBackground } from "@/components/theme/ThemeBackground";

export default function LoginPage() {
  return (
    <div className="relative flex min-h-dvh items-center justify-center px-4 py-8">
      <ThemeBackground />
      <div className="relative z-10 w-full max-w-md">
        <LoginForm />
      </div>
    </div>
  );
}
