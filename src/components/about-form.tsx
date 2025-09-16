"use client";

import { useState, useEffect } from "react";

const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL || "";
const SUPABASE_ANON_KEY = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "";

interface AboutFormProps {
  email?: string;
}

export function AboutForm({ email }: AboutFormProps) {
  const [aboutText, setAboutText] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState<"success" | "error">(
    "success"
  );

  useEffect(() => {
    if (email) {
      fetchAboutText();
    }
  }, [email]);

  const fetchAboutText = async () => {
    try {
      setIsLoading(true);
      const res = await fetch(
        `${SUPABASE_URL}/profiles?email=eq.${encodeURIComponent(email || "")}`,
        {
          method: "GET",
          headers: {
            apikey: SUPABASE_ANON_KEY,
            "Content-Type": "application/json",
          },
        }
      );

      if (!res.ok) {
        throw new Error(`HTTP error! status: ${res.status}`);
      }

      const data = await res.json();

      if (data && data.length > 0) {
        // Get the about text from the user's profile
        setAboutText(data[0].about || "");
      }
    } catch (error) {
      console.error("Error fetching about text:", error);
      setMessage("Error loading about text");
      setMessageType("error");
    } finally {
      setIsLoading(false);
    }
  };

  const saveAboutText = async () => {
    try {
      setIsSaving(true);
      setMessage("");

      const res = await fetch(
        `${SUPABASE_URL}/profiles?email=eq.${encodeURIComponent(email || "")}`,
        {
          method: "PATCH",
          headers: {
            apikey: SUPABASE_ANON_KEY,
            "Content-Type": "application/json",
            Prefer: "return=minimal",
          },
          body: JSON.stringify({
            about: aboutText,
          }),
        }
      );

      if (!res.ok) {
        throw new Error(`HTTP error! status: ${res.status}`);
      }

      setMessage("About text saved successfully!");
      setMessageType("success");
    } catch (error) {
      console.error("Error saving about text:", error);
      setMessage("Error saving about text");
      setMessageType("error");
    } finally {
      setIsSaving(false);
    }
  };

  if (isLoading) {
    return (
      <div className="p-8">
        <div className="text-center">
          <p className="text-gray-500">Loading about text...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6">
      <div className="max-w-md mx-auto">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">About Form</h2>

        <div className="space-y-4">
          <div>
            <label
              htmlFor="about"
              className="block text-sm font-medium text-gray-700 mb-2"
            >
              About Text
            </label>
            <textarea
              id="about"
              value={aboutText}
              onChange={(e) => setAboutText(e.target.value)}
              rows={6}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-black focus:border-black transition-colors"
              placeholder="Enter your about text..."
            />
          </div>

          <button
            onClick={saveAboutText}
            disabled={isSaving}
            className={`w-full py-3 px-4 rounded-md text-sm font-medium ${
              isSaving
                ? "bg-gray-400 text-gray-200 cursor-not-allowed"
                : "bg-black text-white hover:bg-[#1a1a1a]"
            }`}
          >
            {isSaving ? "Saving..." : "Save About Text"}
          </button>

          {message && (
            <div
              className={`text-sm text-center ${
                messageType === "success" ? "text-green-600" : "text-red-600"
              }`}
            >
              {message}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
