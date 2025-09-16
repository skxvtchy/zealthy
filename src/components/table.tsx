"use client";

import { useState, useEffect } from "react";

const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL || "";
const SUPABASE_ANON_KEY = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "";

interface profileData {
  id?: number;
  email: string;
  password: string;
  about: string;
  city: string;
  state: string;
  zip: string;
  birthdate: string;
}

interface RawSupabaseData {
  id?: number;
  email: string;
  password: string;
  about?: string;
  city?: string;
  state?: string;
  zip?: string;
  birthdate?: string;
}

export function Table() {
  const [data, setData] = useState<profileData[]>([]);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      if (!SUPABASE_URL || !SUPABASE_ANON_KEY) {
        console.error("Missing Supabase environment variables");
        return;
      }

      // sort by created_at in ascending order
      const res = await fetch(`${SUPABASE_URL}/profiles`, {
        method: "GET",
        headers: {
          apikey: SUPABASE_ANON_KEY,
          "Content-Type": "application/json",
        },
      });

      if (!res.ok) {
        throw new Error(`HTTP error! status: ${res.status}`);
      }

      const json = await res.json();
      //   console.log("Fetched data:", json);

      if (json && Array.isArray(json)) {
        const transformedData = json.map((item: RawSupabaseData) => ({
          id: item.id,
          email: item.email || "",
          password: item.password || "",
          about: item.about || "",
          city: item.city || "",
          state: item.state || "",
          zip: item.zip || "",
          birthdate: item.birthdate || "",
        }));

        setData(transformedData);
        console.log("Data set successfully, length:", transformedData.length);
      } else {
        console.error("Invalid data format:", json);
        setData([]);
      }
    } catch (error) {
      console.error("Error fetching data:", error);
      setData([]);
    }
  };

  return (
    <div className="w-full bg-white rounded-lg border border-gray-200 h-full flex flex-col">
      <div className="p-6 flex-1">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-semibold text-gray-900">Profile Data</h3>
        </div>
        <div className="overflow-x-auto border border-gray-200 rounded-md flex-1">
          <table className="w-full">
            <thead className="bg-[#e6e6eb] rounded-md">
              <tr>
                <th className="text-left py-3 px-4 font-medium text-gray-900 text-sm">
                  ID
                </th>
                <th className="text-left py-3 px-4 font-medium text-gray-900 text-sm">
                  Email
                </th>
                <th className="text-left py-3 px-4 font-medium text-gray-900 text-sm">
                  Password
                </th>
                <th className="text-left py-3 px-4 font-medium text-gray-900 text-sm">
                  About
                </th>
                <th className="text-left py-3 px-4 font-medium text-gray-900 text-sm">
                  City
                </th>
                <th className="text-left py-3 px-4 font-medium text-gray-900 text-sm">
                  State
                </th>
                <th className="text-left py-3 px-4 font-medium text-gray-900 text-sm">
                  Zip
                </th>
                <th className="text-left py-3 px-4 font-medium text-gray-900 text-sm">
                  Birthdate
                </th>
              </tr>
            </thead>
            <tbody>
              {data.map((entry, index) => (
                <tr
                  key={`${entry.id || index}`}
                  className={`border-b border-gray-100 hover:bg-gray-50 transition-colors ${
                    index === data.length - 1 ? "border-b-0" : ""
                  }`}
                >
                  <td className="py-3 px-4 text-sm font-medium text-gray-900">
                    {entry.id || "New"}
                  </td>
                  <td className="py-3 px-4 text-sm text-gray-900">
                    {entry.email}
                  </td>
                  <td className="py-3 px-4 text-sm text-gray-900">
                    {entry.password || "N/A"}
                  </td>
                  <td className="py-3 px-4 text-sm text-gray-600">
                    {entry.about || "N/A"}
                  </td>
                  <td className="py-3 px-4 text-sm text-gray-900">
                    {entry.city || "N/A"}
                  </td>
                  <td className="py-3 px-4 text-sm text-gray-900">
                    {entry.state || "N/A"}
                  </td>
                  <td className="py-3 px-4 text-sm text-gray-900">
                    {entry.zip || "N/A"}
                  </td>
                  <td className="py-3 px-4 text-sm text-gray-900">
                    {entry.birthdate || "N/A"}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
