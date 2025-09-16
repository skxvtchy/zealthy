"use client";

import { useState, useEffect } from "react";

const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL || "";
const SUPABASE_ANON_KEY = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "";

interface AddressFormProps {
  email?: string;
}

export function AddressForm({ email }: AddressFormProps) {
  const [city, setCity] = useState("");
  const [state, setState] = useState("");
  const [zip, setZip] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState<"success" | "error">(
    "success"
  );

  useEffect(() => {
    if (email) {
      fetchAddressData();
    }
  }, [email]);

  const fetchAddressData = async () => {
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
        // Get the address data from the user's profile
        setCity(data[0].city || "");
        setState(data[0].state || "");
        setZip(data[0].zip || "");
      }
    } catch (error) {
      console.error("Error fetching address data:", error);
      setMessage("Error loading address data");
      setMessageType("error");
    } finally {
      setIsLoading(false);
    }
  };

  const saveAddressData = async () => {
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
            city: city,
            state: state,
            zip: zip,
          }),
        }
      );

      if (!res.ok) {
        throw new Error(`HTTP error! status: ${res.status}`);
      }

      setMessage("Address saved successfully!");
      setMessageType("success");
    } catch (error) {
      console.error("Error saving address data:", error);
      setMessage("Error saving address data");
      setMessageType("error");
    } finally {
      setIsSaving(false);
    }
  };

  if (isLoading) {
    return (
      <div className="p-8">
        <div className="text-center">
          <p className="text-gray-500">Loading address data...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6">
      <div className="space-y-4 max-w-md mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label
              htmlFor="city"
              className="block text-sm font-medium text-gray-700 mb-2"
            >
              City
            </label>
            <input
              id="city"
              type="text"
              value={city}
              onChange={(e) => setCity(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-black focus:border-black transition-colors"
              placeholder="Enter city"
            />
          </div>

          <div>
            <label
              htmlFor="state"
              className="block text-sm font-medium text-gray-700 mb-2"
            >
              State
            </label>
            <input
              id="state"
              type="text"
              value={state}
              onChange={(e) => setState(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-black focus:border-black transition-colors"
              placeholder="Enter state"
            />
          </div>
        </div>

        <div>
          <label
            htmlFor="zip"
            className="block text-sm font-medium text-gray-700 mb-2"
          >
            ZIP Code
          </label>
          <input
            id="zip"
            type="text"
            value={zip}
            onChange={(e) => setZip(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-black focus:border-black transition-colors"
            placeholder="Enter ZIP code"
          />
        </div>

        <button
          onClick={saveAddressData}
          disabled={isSaving}
          className={`w-full py-3 px-4 rounded-md text-sm font-medium ${
            isSaving
              ? "bg-gray-400 text-gray-200 cursor-not-allowed"
              : "bg-black text-white hover:bg-[#1a1a1a]"
          }`}
        >
          {isSaving ? "Saving..." : "Save Address"}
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
