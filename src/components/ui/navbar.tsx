"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Geist } from "next/font/google";

import {
  GraduationCap,
  Laptop,
  Building2,
  Landmark,
  type LucideIcon,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const geist = Geist({
  subsets: ["latin"],
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
});

interface SignUpRole {
  label: string;
  href: string;
  icon: LucideIcon;
}

const signUpRoles: SignUpRole[] = [
  { label: "as Student", href: "/signup/student", icon: GraduationCap },
  { label: "as Freelancer", href: "/signup/freelancer", icon: Laptop },
  {
    label: "as Company or Organization",
    href: "/signup/organization",
    icon: Building2,
  },
  {
    label: "as College or University",
    href: "/signup/institution",
    icon: Landmark,
  },
];

interface NavItem {
  label: string;
  href: string;
}

const navItems: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Forums", href: "/forums" },
  { label: "Contact us", href: "/contact-us" },
  { label: "Explore Opportunities", href: "/explore-opportunities" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  const isActive = (href: string) => pathname === href;

  return (
    <nav
      className={`${geist.className} bg-white px-6 md:px-12 lg:px-24 xl:px-40 py-4 flex items-center justify-between relative`}
    >
      <Link href="/">
        <h1 className="text-2xl font-bold text-blue-600">InterNova</h1>
      </Link>

      {/* Desktop Navigation */}
      <div className="hidden md:flex items-center bg-zinc-50 border border-zinc-200 rounded-full px-1 py-1 gap-2">
        {navItems.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={`px-4 py-1.5 rounded-full text-sm transition-colors ${
              isActive(item.href)
                ? "bg-white border border-zinc-200 font-medium text-zinc-800 hover:text-zinc-600"
                : "text-zinc-500 hover:text-zinc-400"
            }`}
          >
            {item.label}
          </Link>
        ))}
      </div>

      {/* Desktop CTA */}
      <DropdownMenu>
        <DropdownMenuTrigger
          render={
            <Button
              variant="outline"
              className="hidden md:flex items-center gap-2.5 bg-linear-to-r from-zinc-950 to-zinc-500 text-zinc-50 hover:text-zinc-200 hover:bg-transparent border-0 text-sm font-medium pl-5 pr-2 py-2 h-auto rounded-full cursor-pointer"
            >
              Sign up
              <span className="size-7 rounded-full bg-white flex items-center justify-center shrink-0">
                <svg
                  width="12"
                  height="10"
                  viewBox="0 0 12 10"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M.6 4.602h10m-4-4 4 4-4 4"
                    stroke="#3f3f47"
                    strokeWidth="1.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
            </Button>
          }
        />
        <DropdownMenuContent
          align="end"
          sideOffset={12}
          className="min-w-64 p-1.5"
        >
          {signUpRoles.map((role) => {
            const Icon = role.icon;
            return (
              <DropdownMenuItem
                key={role.href}
                render={<Link href={role.href} />}
                className="gap-2.5 py-2 px-2.5 whitespace-nowrap cursor-pointer"
              >
                <Icon className="size-4 text-zinc-500 shrink-0" />
                <span>{role.label}</span>
              </DropdownMenuItem>
            );
          })}
        </DropdownMenuContent>
      </DropdownMenu>

      {/* Mobile Hamburger Toggle */}
      <button
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle Menu"
        className="md:hidden flex flex-col gap-1.5 cursor-pointer bg-transparent border-0 p-1"
      >
        <span
          className={`block w-6 h-0.5 bg-zinc-800 transition-transform ${
            menuOpen ? "rotate-45 translate-y-2" : ""
          }`}
        />
        <span
          className={`block w-6 h-0.5 bg-zinc-800 transition-opacity ${
            menuOpen ? "opacity-0" : ""
          }`}
        />
        <span
          className={`block w-6 h-0.5 bg-zinc-800 transition-transform ${
            menuOpen ? "-rotate-45 -translate-y-2" : ""
          }`}
        />
      </button>

      {/* Mobile Drawer */}
      {menuOpen && (
        <div className="absolute top-full left-0 w-full bg-white border-t border-zinc-200 flex flex-col p-5 gap-1 md:hidden z-50">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setMenuOpen(false)}
              className={`px-4 py-2.5 rounded-lg text-sm ${
                isActive(item.href)
                  ? "bg-zinc-50 font-medium text-zinc-800"
                  : "text-zinc-500 hover:bg-zinc-50"
              }`}
            >
              {item.label}
            </Link>
          ))}

          <div className="mt-3 pt-3 border-t border-zinc-100 flex flex-col gap-1">
            <span className="px-4 py-1 text-xs font-medium uppercase tracking-wider text-zinc-400">
              Sign up
            </span>
            {signUpRoles.map((role) => {
              const Icon = role.icon;
              return (
                <Link
                  key={role.href}
                  href={role.href}
                  onClick={() => setMenuOpen(false)}
                  className="flex items-center gap-2.5 px-4 py-2.5 rounded-lg text-sm text-zinc-600 hover:bg-zinc-50"
                >
                  <Icon className="size-4 text-zinc-500 shrink-0" />
                  <span>{role.label}</span>
                </Link>
              );
            })}
          </div>
        </div>
      )}
    </nav>
  );
}
