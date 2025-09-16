"use client";

import { useState, useEffect } from "react";

const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL || "";
const SUPABASE_ANON_KEY = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "";

interface BirthdateFormProps {
  email?: string;
}

export function BirthdateForm({ email }: BirthdateFormProps) {
  const [birthdate, setBirthdate] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState<"success" | "error">(
    "success"
  );

  useEffect(() => {
    if (email) {
      fetchBirthdateData();
    }
  }, [email]);

  const fetchBirthdateData = async () => {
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
        // Get the birthdate from the user's profile
        setBirthdate(data[0].birthdate || "");
      }
    } catch (error) {
      console.error("Error fetching birthdate data:", error);
      setMessage("Error loading birthdate data");
      setMessageType("error");
    } finally {
      setIsLoading(false);
    }
  };

  const saveBirthdateData = async () => {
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
            birthdate: birthdate,
          }),
        }
      );

      if (!res.ok) {
        throw new Error(`HTTP error! status: ${res.status}`);
      }

      setMessage("Birthdate saved successfully!");
      setMessageType("success");
    } catch (error) {
      console.error("Error saving birthdate data:", error);
      setMessage("Error saving birthdate data");
      setMessageType("error");
    } finally {
      setIsSaving(false);
    }
  };

  if (isLoading) {
    return (
      <div className="p-8">
        <div className="text-center">
          <p className="text-gray-500">Loading birthdate data...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6">
      <div className="space-y-4 max-w-md mx-auto">
        <div>
          <label
            htmlFor="birthdate"
            className="block text-sm font-medium text-gray-700 mb-2"
          >
            Birthdate
          </label>
          <input
            id="birthdate"
            type="date"
            value={birthdate}
            onChange={(e) => setBirthdate(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-black focus:border-black transition-colors"
          />
        </div>

        <button
          onClick={saveBirthdateData}
          disabled={isSaving}
          className={`w-full py-3 px-4 rounded-md text-sm font-medium ${
            isSaving
              ? "bg-gray-400 text-gray-200 cursor-not-allowed"
              : "bg-black text-white hover:bg-[#1a1a1a]"
          }`}
        >
          {isSaving ? "Saving..." : "Save Birthdate"}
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
  );
}
