"use client";

import { useState, useEffect } from "react";

const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL || "";
const SUPABASE_ANON_KEY = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "";

const COMPONENTS = ["About", "Address", "Birthdate"];

export function Admin() {
  const [aboutPage, setAboutPage] = useState(1);
  const [addressPage, setAddressPage] = useState(1);
  const [birthdatePage, setBirthdatePage] = useState(1);
  const [isLoading, setIsLoading] = useState(false);
  const [isFetching, setIsFetching] = useState(true);
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState<"success" | "error">(
    "success"
  );

  useEffect(() => {
    fetchComponentPages();
  }, []);

  const fetchComponentPages = async () => {
    try {
      setIsFetching(true);
      const res = await fetch(`${SUPABASE_URL}/components`, {
        method: "GET",
        headers: {
          apikey: SUPABASE_ANON_KEY,
          "Content-Type": "application/json",
        },
      });

      if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`);

      const data = await res.json();

      if (data && data.length > 0) {
        const row = data[0]; // take the first record
        setAboutPage(Number(row.about) || 1);
        setAddressPage(Number(row.address) || 1);
        setBirthdatePage(Number(row.birthdate) || 1);
      }
    } catch (error) {
      console.error("Error fetching component pages:", error);
      setMessage("Error loading component pages");
      setMessageType("error");
    } finally {
      setIsFetching(false);
    }
  };

  const togglePage = (component: string) => {
    switch (component) {
      case "About":
        setAboutPage((prev) => (prev === 1 ? 2 : 1));
        break;
      case "Address":
        setAddressPage((prev) => (prev === 1 ? 2 : 1));
        break;
      case "Birthdate":
        setBirthdatePage((prev) => (prev === 1 ? 2 : 1));
        break;
    }
  };

  const getPageNumber = (component: string) => {
    switch (component) {
      case "About":
        return aboutPage;
      case "Address":
        return addressPage;
      case "Birthdate":
        return birthdatePage;
      default:
        return 1;
    }
  };

  const saveConfiguration = async () => {
    try {
      setIsLoading(true);
      setMessage("");

      // Validation
      if (aboutPage === 1 && addressPage === 1 && birthdatePage === 1) {
        setMessage("Error: All pages cannot be set to 1");
        setMessageType("error");
        return;
      }

      if (aboutPage === 2 && addressPage === 2 && birthdatePage === 2) {
        setMessage("Error: All pages cannot be set to 2");
        setMessageType("error");
        return;
      }

      // Build payload
      const updates = {
        about: aboutPage,
        address: addressPage,
        birthdate: birthdatePage,
      };

      // Single PATCH request
      const res = await fetch(`${SUPABASE_URL}/components?id=eq.1`, {
        method: "PATCH",
        headers: {
          apikey: SUPABASE_ANON_KEY,
          "Content-Type": "application/json",
          Prefer: "return=minimal", // no extra payload
        },
        body: JSON.stringify(updates),
      });

      if (!res.ok) {
        throw new Error(`HTTP error! status: ${res.status}`);
      }

      setMessage("Configuration saved successfully!");
      setMessageType("success");
    } catch (error) {
      console.error("Error saving configuration:", error);
      setMessage("Error saving configuration");
      setMessageType("error");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col gap-8 max-w-[800px] mx-auto">
      {/* Admin Form Card */}
      <div className="bg-white rounded-lg overflow-hidden border border-gray-300">
        <div className="grid grid-cols-1">
          {/* Form Section */}
          <div className="p-6 md:p-8">
            <div className="flex flex-col gap-6">
              {/* Header */}
              <div className="text-center">
                <h1 className="text-2xl font-bold text-gray-900 mb-1">
                  Component Management
                </h1>
                <p className="text-gray-700">
                  Manage component page assignments
                </p>
              </div>

              {/* Components List */}
              <div className="space-y-4">
                {isFetching ? (
                  <div className="text-center py-4">
                    <p className="text-gray-500">Loading components...</p>
                  </div>
                ) : (
                  COMPONENTS.map((component) => (
                    <div
                      key={component}
                      className="flex items-center justify-between p-4 border border-gray-200 rounded-md hover:bg-gray-50 transition-colors"
                    >
                      <div className="font-medium text-gray-900">
                        {component}
                      </div>
                      <button
                        onClick={() => togglePage(component)}
                        className="px-4 py-2 rounded-md text-sm font-medium bg-black text-white hover:bg-[#1a1a1a] transition-colors"
                      >
                        Page {getPageNumber(component)}
                      </button>
                    </div>
                  ))
                )}
              </div>

              {/* Save Button */}
              <button
                onClick={saveConfiguration}
                disabled={isLoading || isFetching}
                className={`w-full py-3 px-2 mb-2 mt-6 rounded-md focus:outline-none text-[14px] font-[500] ${
                  isLoading || isFetching
                    ? "bg-gray-400 text-gray-200 cursor-not-allowed"
                    : "bg-black text-white hover:bg-[#1a1a1a]"
                }`}
              >
                {isLoading
                  ? "Saving..."
                  : isFetching
                  ? "Loading..."
                  : "Save Configuration"}
              </button>

              {/* Message Display */}
              {message && (
                <div
                  className={`text-sm text-center ${
                    messageType === "success"
                      ? "text-green-600"
                      : "text-red-600"
                  }`}
                >
                  {message}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
