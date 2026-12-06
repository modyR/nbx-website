"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { FaArrowLeft, FaArrowRight, FaTimes } from "react-icons/fa";

export default function Sidebar() {
  const [isOpen, setIsOpen] = useState(true);
  const [isMobile, setIsMobile] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
      // On mobile, sidebar should be closed by default
      if (window.innerWidth < 768) {
        setIsOpen(false);
      } else {
        setIsOpen(true);
      }
    };

    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  const toggleSidebar = () => {
    setIsOpen(!isOpen);
  };

  const closeSidebar = () => {
    if (isMobile) {
      setIsOpen(false);
    }
  };

  const handleLogout = async () => {
    try {
      // Clear the cookie by setting it to expire
      document.cookie = "OurSiteJWT=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";
      // Redirect to home/login page
      router.push("/");
    } catch (error) {
      console.error("Logout error:", error);
      router.push("/");
    }
  };

  return (
    <>
      {/* Overlay for mobile */}
      {isMobile && isOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
          onClick={closeSidebar}
        />
      )}

      <div id="sidenavv" className="relative">
        {/* Sidebar */}
        <nav
          className={`fixed top-0 left-0 h-full bg-[#343a40] text-white z-50 transition-transform duration-300 ease-in-out overflow-y-auto scrollbar-hide ${isMobile
            ? isOpen
              ? "translate-x-0 w-64"
              : "-translate-x-full w-64"
            : isOpen
              ? "translate-x-0 w-[200px]"
              : "-translate-x-full w-[200px]"
            }`}
          style={{
            padding: isOpen ? "16px" : "0",
            msOverflowStyle: 'none',  /* IE and Edge */
            scrollbarWidth: 'none',   /* Firefox */
          }}
        >
          {/* Webkit scrollbar hide */}
          <style jsx>{`
            nav::-webkit-scrollbar {
              display: none;
            }
          `}</style>
          <div className="h-full flex flex-col">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-center flex-1 text-lg font-semibold">Dashboard</h3>
              {isMobile && (
                <button
                  onClick={closeSidebar}
                  className="text-white hover:text-gray-300 p-2 -mr-2"
                  aria-label="Close sidebar"
                >
                  <FaTimes />
                </button>
              )}
            </div>
            <ul className="flex-1 list-none p-0 m-0 space-y-3">
              <li>
                <a
                  href="/dashboard/hero"
                  onClick={closeSidebar}
                  className="block text-white no-underline hover:text-gray-300 py-2 px-3 rounded transition-colors"
                >
                  Hero
                </a>
              </li>
              <li>
                <a
                  href="/dashboard/companyprofile"
                  onClick={closeSidebar}
                  className="block text-white no-underline hover:text-gray-300 py-2 px-3 rounded transition-colors"
                >
                  Company Profile
                </a>
              </li>
              <li>
                <a
                  href="/dashboard/about"
                  onClick={closeSidebar}
                  className="block text-white no-underline hover:text-gray-300 py-2 px-3 rounded transition-colors"
                >
                  About
                </a>
              </li>
              <li>
                <a
                  href="/dashboard/valueproposition"
                  onClick={closeSidebar}
                  className="block text-white no-underline hover:text-gray-300 py-2 px-3 rounded transition-colors"
                >
                  Value Proposition
                </a>
              </li>
              <li>
                <a
                  href="/dashboard/services"
                  onClick={closeSidebar}
                  className="block text-white no-underline hover:text-gray-300 py-2 px-3 rounded transition-colors"
                >
                  Services
                </a>
              </li>
              <li>
                <a
                  href="/dashboard/expertise"
                  onClick={closeSidebar}
                  className="block text-white no-underline hover:text-gray-300 py-2 px-3 rounded transition-colors"
                >
                  Expertise & Tools
                </a>
              </li>
              <li>
                <a
                  href="/dashboard/industries"
                  onClick={closeSidebar}
                  className="block text-white no-underline hover:text-gray-300 py-2 px-3 rounded transition-colors"
                >
                  Industries
                </a>
              </li>
              <li>
                <a
                  href="/dashboard/whynbs"
                  onClick={closeSidebar}
                  className="block text-white no-underline hover:text-gray-300 py-2 px-3 rounded transition-colors"
                >
                  Why NBS
                </a>
              </li>
              <li>
                <a
                  href="/dashboard/contactsection"
                  onClick={closeSidebar}
                  className="block text-white no-underline hover:text-gray-300 py-2 px-3 rounded transition-colors"
                >
                  Contact & Footer
                </a>
              </li>
              <li>
                <a
                  href="/dashboard/leads"
                  onClick={closeSidebar}
                  className="block text-white no-underline hover:text-gray-300 py-2 px-3 rounded transition-colors"
                >
                  Get Started Leads
                </a>
              </li>
              <li>
                <a
                  href="/dashboard/sitesettings"
                  onClick={closeSidebar}
                  className="block text-white no-underline hover:text-gray-300 py-2 px-3 rounded transition-colors"
                >
                  Section Visibility
                </a>
              </li>

              <li className="mt-6 pt-4 border-t border-white border-opacity-10">
                <a
                  href="#"
                  onClick={(e) => {
                    e.preventDefault();
                    handleLogout();
                  }}
                  className="block text-white no-underline hover:text-gray-300 py-2 px-3 rounded transition-colors cursor-pointer"
                >
                  Logout
                </a>
              </li>
            </ul>
          </div>
        </nav>

        {/* Toggle Button - Hidden on mobile when sidebar is open */}
        {(!isMobile || !isOpen) && (
          <button
            onClick={toggleSidebar}
            className={`fixed top-5 z-50 bg-black text-white border-none cursor-pointer p-2 text-lg rounded transition-all duration-300 ${isMobile
              ? "left-2"
              : isOpen
                ? "left-[200px]"
                : "left-2"
              }`}
            aria-label="Toggle sidebar"
          >
            {isOpen ? <FaArrowLeft /> : <FaArrowRight />}
          </button>
        )}

        {/* Spacer to push content - only on desktop */}
        {!isMobile && (
          <div
            className="transition-all duration-300"
            style={{ marginLeft: isOpen ? "200px" : "0" }}
          />
        )}
      </div>
    </>
  );
}
