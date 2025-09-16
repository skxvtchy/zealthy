import Image from "next/image";
import { LoginForm } from "@/components/login-form";

export default function Home() {
  return (
    <div className="min-h-screen flex items-center justify-center pt-26 pb-56">
      <div className="w-full">
        <LoginForm />
      </div>
    </div>
  );
}
