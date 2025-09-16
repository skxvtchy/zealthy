"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { AboutForm } from "./about-form";
import { AddressForm } from "./address-form";
import { BirthdateForm } from "./birthdate-form";

const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL || "";
const SUPABASE_ANON_KEY = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "";

interface OnboardProps {
  page: number;
  email?: string;
  onComplete?: () => void;
  onPageChange?: (newPage: number) => void;
}

export function Onboard({
  page,
  email,
  onComplete,
  onPageChange,
}: OnboardProps) {
  // State for component page assignments from database
  const [aboutPage, setAboutPage] = useState(1);
  const [addressPage, setAddressPage] = useState(1);
  const [birthdatePage, setBirthdatePage] = useState(1);
  const [isLoading, setIsLoading] = useState(true);

  // Fetch component page assignments from Supabase on mount
  useEffect(() => {
    fetchComponentPages();
  }, []);

  /**
   * Fetches which page each form should appear on from Supabase
   */
  const fetchComponentPages = async () => {
    try {
      setIsLoading(true);

      const response = await fetch(`${SUPABASE_URL}/components`, {
        method: "GET",
        headers: {
          apikey: SUPABASE_ANON_KEY,
          "Content-Type": "application/json",
        },
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();

      if (data && data.length > 0) {
        const config = data[0]; // Get the first configuration record
        setAboutPage(Number(config.about));
        setAddressPage(Number(config.address));
        setBirthdatePage(Number(config.birthdate));
      }
    } catch (error) {
      console.error("Error fetching component pages:", error);
    } finally {
      setIsLoading(false);
    }
  };

  /**
   * Updates the user's current page in their profile
   */
  const updateUserPage = async (newPage: number) => {
    if (!email) return;

    try {
      await fetch(
        `${SUPABASE_URL}/profiles?email=eq.${encodeURIComponent(email)}`,
        {
          method: "PATCH",
          headers: {
            apikey: SUPABASE_ANON_KEY,
            "Content-Type": "application/json",
            Prefer: "return=minimal",
          },
          body: JSON.stringify({
            page: newPage,
          }),
        }
      );
    } catch (error) {
      console.error("Error updating user page:", error);
    }
  };

  // Show loading state while fetching configuration
  if (isLoading) {
    return (
      <div className="flex flex-col gap-8 max-w-[600px] mx-auto">
        <div className="text-center">
          <p className="text-gray-500">Loading form configuration...</p>
        </div>
      </div>
    );
  }

  /**
   * Renders a form card with consistent styling
   */
  const renderFormCard = (
    formName: string,
    FormComponent: React.ComponentType<{ email?: string }>
  ) => (
    <div className="bg-white rounded-lg border border-gray-300 overflow-hidden">
      <div className="bg-gray-50 px-6 py-4 border-b border-gray-200">
        <h3 className="text-lg font-semibold text-gray-900">{formName}</h3>
      </div>
      <FormComponent email={email} />
    </div>
  );

  /**
   * Renders forms with appropriate layout based on count
   */
  const renderForms = (pageNumber: number) => {
    const forms: React.ReactNode[] = [];
    if (aboutPage === pageNumber)
      forms.push(
        <div key="about-form">{renderFormCard("About Form", AboutForm)}</div>
      );
    if (addressPage === pageNumber)
      forms.push(
        <div key="address-form">
          {renderFormCard("Address Form", AddressForm)}
        </div>
      );
    if (birthdatePage === pageNumber)
      forms.push(
        <div key="birthdate-form">
          {renderFormCard("Birthdate Form", BirthdateForm)}
        </div>
      );

    // If no forms, return empty div
    if (forms.length === 0) {
      return <div></div>;
    }

    // If only one form, center it
    if (forms.length === 1 && forms[0]) {
      return (
        <div className="flex justify-center">
          <div className="w-full max-w-md">{forms[0]}</div>
        </div>
      );
    }

    // If multiple forms, use grid layout
    return <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">{forms}</div>;
  };

  /**
   * Renders the page header with dots and page number
   */
  const renderPageHeader = () => (
    <div className="text-center">
      {/* Dots Indicator */}
      <div className="flex justify-center space-x-3 mb-4">
        <div className="w-4 h-4 rounded-full bg-blue-600"></div>
        <div className="w-4 h-4 rounded-full bg-blue-600"></div>
        <div className="w-4 h-4 rounded-full bg-blue-600"></div>
      </div>

      {/* Page Number Display */}
      <div className="inline-block px-4 py-2 bg-blue-100 text-blue-800 rounded-full text-sm font-medium">
        Page {page}
      </div>

      {/* Email Display */}
      {email && (
        <div className="mt-2 px-4 py-2 bg-gray-100 text-gray-700 rounded-full text-sm">
          Welcome, {email}
        </div>
      )}
    </div>
  );

  // Page 2: Show forms assigned to page 2
  if (page === 2) {
    return (
      <div className="flex flex-col gap-8 max-w-[1200px] mx-auto">
        {renderPageHeader()}

        {/* Forms - Show forms based on database configuration */}
        {renderForms(2)}

        {/* Navigation - Back button only */}
        <div className="flex justify-start items-center">
          <button
            onClick={async () => {
              await updateUserPage(1);
              onPageChange?.(1);
            }}
            className="flex items-center gap-2 px-6 py-3 bg-gray-200 text-gray-800 rounded-md hover:bg-gray-300 focus:outline-none text-sm font-medium transition-colors"
          >
            <svg
              className="w-4 h-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M15 19l-7-7 7-7"
              />
            </svg>
            Back to Page 1
          </button>
        </div>
      </div>
    );
  }

  // Page 1: Show forms assigned to page 1
  return (
    <div className="flex flex-col gap-8 max-w-[1200px] mx-auto">
      {renderPageHeader()}

      {/* Forms - Show forms based on database configuration */}
      {renderForms(1)}

      {/* Navigation - Next button only */}
      <div className="flex justify-end items-center">
        <button
          onClick={async () => {
            await updateUserPage(2);
            onPageChange?.(2);
          }}
          className="flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-md hover:bg-blue-700 focus:outline-none text-sm font-medium transition-colors"
        >
          Next Page
          <svg
            className="w-4 h-4"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M9 5l7 7-7 7"
            />
          </svg>
        </button>
      </div>
    </div>
  );
}
