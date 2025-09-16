"use client";

import Image from "next/image";
import { LoginForm } from "@/components/login-form";
import { Onboard } from "@/components/onboard";
import { useState } from "react";

export default function Home() {
  const [page, setPage] = useState(0);
  const [email, setEmail] = useState("");

  const handlePageUpdate = (newPage: number) => {
    setPage(newPage);
  };

  const handleEmailUpdate = (userEmail: string) => {
    setEmail(userEmail);
  };

  return (
    <div className="min-h-screen flex items-center justify-center pt-26 pb-56">
      <div className="w-full">
        {page != 0 ? (
          <Onboard page={page} email={email} onPageChange={handlePageUpdate} />
        ) : (
          <LoginForm
            page={page}
            onPageUpdate={handlePageUpdate}
            onEmailUpdate={handleEmailUpdate}
          />
        )}
      </div>
    </div>
  );
}
