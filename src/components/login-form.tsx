"use client";

import Image from "next/image";
import { useState } from "react";
import { checkCredentials } from "@/lib/auth";

interface LoginFormProps {
  page: number;
  onPageUpdate: (newPage: number) => void;
  onEmailUpdate: (email: string) => void;
}

export function LoginForm({
  page,
  onPageUpdate,
  onEmailUpdate,
}: LoginFormProps) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState<"success" | "error">(
    "success"
  );

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setMessage("");

    if (!email || !password) {
      setMessage("Please fill in all fields");
      setMessageType("error");
      setIsLoading(false);
      return;
    }

    try {
      const result = await checkCredentials(email, password);

      if (result.success) {
        setMessage(result.message);
        setMessageType("success");

        // Pass email to parent component
        onEmailUpdate(email);

        // If account was created successfully, increment page
        if (result.success === true) {
          // console.log(result);
          onPageUpdate(result.page || 1);
        }

        // Reset form
        setEmail("");
        setPassword("");
      } else {
        setMessage(result.message);
        setMessageType("error");
      }
    } catch {
      setMessage("An unexpected error occurred");
      setMessageType("error");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col gap-8 max-w-[800px] mx-auto">
      {/* Login Form Card */}

      <div className="bg-white rounded-lg overflow-hidden border border-gray-300">
        <div className="grid grid-cols-1 md:grid-cols-2">
          {/* Form Section */}

          <div className="p-6 md:p-8">
            <div className="flex flex-col gap-6">
              {/* Header */}

              <div className="text-center">
                <h1 className="text-2xl font-bold text-gray-900 mb-1">
                  Welcome back
                </h1>
                <p className="text-gray-700">Login to your Zealthy account</p>
              </div>

              {/* Page Display */}
              {/* <div className="p-2 bg-gray-50 text-gray-700 border border-gray-200 rounded-md text-center">
                <p className="text-sm font-medium">Current Page: {page}</p>
              </div> */}

              {/* Form Fields */}
              <form onSubmit={handleSubmit} className="space-y-4">
                {/* Email Field */}
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <label htmlFor="email" className="text-[15px] font-[500]">
                      Email
                    </label>
                  </div>
                  <input
                    id="email"
                    type="email"
                    placeholder="m@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="w-full px-3 py-2 border border-gray-300 rounded-md placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-black focus:border-black transition-colors"
                  />
                </div>

                {/* Password Field */}
                <div>
                  <label
                    htmlFor="password"
                    className="block text-[15px] font-[500] mb-2"
                  >
                    Password
                  </label>
                  <input
                    id="password"
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-black focus:border-black transition-colors"
                  />
                </div>

                {/* Login Button */}
                <button
                  type="submit"
                  disabled={isLoading}
                  className={`w-full py-3 px-2 mb-2 mt-10 rounded-md focus:outline-none text-[14px] font-[500] ${
                    isLoading
                      ? "bg-gray-400 text-gray-200 cursor-not-allowed"
                      : "bg-black text-white hover:bg-[#1a1a1a]"
                  }`}
                >
                  {isLoading ? "Processing..." : "Login / Signup"}
                </button>

                {message && (
                  <div
                    className={`text-sm items-center text-center ${
                      messageType === "success"
                        ? "text-green-600"
                        : "text-red-600"
                    }`}
                  >
                    {message}
                  </div>
                )}
              </form>
            </div>
          </div>

          {/* Image Section */}
          <div className="relative hidden md:block">
            <Image
              src="/assets/old.jpg"
              alt="Elderly people enjoying life"
              className="w-full h-full object-cover"
              width={500}
              height={500}
            />
          </div>
        </div>
      </div>

      {/* Terms and Privacy */}
      <div className="text-center text-xs text-gray-500">
        By clicking continue, you agree to our{" "}
        <a
          href="#"
          className="text-blue-600 hover:text-blue-500 underline underline-offset-4"
        >
          Terms of Service
        </a>{" "}
        and{" "}
        <a
          href="#"
          className="text-blue-600 hover:text-blue-500 underline underline-offset-4"
        >
          Privacy Policy
        </a>
        .
      </div>
    </div>
  );
}
