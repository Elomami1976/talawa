"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { useTranslations } from "next-intl";
import { useTheme } from "next-themes";
import {
  BookOpen,
  Search,
  Clock,
  Bookmark,
  Settings,
  Mic,
  Moon,
  Sun,
  Menu,
  X,
  Compass,
  BookHeart,
  BookMarked,
  BookCheck,
  ChevronDown,
  Clapperboard,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";

const navItems = [
  { href: "/", labelKey: "home", icon: null },
  { href: "/quran", labelKey: "quran", icon: BookOpen },
  { href: "/reciters", labelKey: "reciters", icon: Mic },
  { href: "/duas", labelKey: "duas", icon: BookHeart },
  { href: "/books", labelKey: "books", icon: BookMarked },
  { href: "/hadith", labelKey: "hadith", icon: BookCheck },
  { href: "/prayer-times", labelKey: "prayerTimes", icon: Clock },
  { href: "/qibla", labelKey: "qibla", icon: Compass },
  { href: "/search", labelKey: "search", icon: Search },
  { href: "/skills/quran-video", labelKey: "quranVideoSkill", icon: Clapperboard },
  { href: "/bookmarks", labelKey: "bookmarks", icon: Bookmark },
  { href: "/settings", labelKey: "settings", icon: Settings },
];

// Primary content links shown directly in the desktop header. Items marked
// `wideOnly` only fit inline from `lg` up; below that they move into "Tools".
const primaryNavItems = [
  { href: "/quran", labelKey: "quran", icon: BookOpen },
  { href: "/reciters", labelKey: "reciters", icon: Mic },
  { href: "/duas", labelKey: "duas", icon: BookHeart },
  { href: "/books", labelKey: "books", icon: BookMarked, wideOnly: true },
  { href: "/hadith", labelKey: "hadith", icon: BookCheck, wideOnly: true },
  { href: "/search", labelKey: "search", icon: Search },
];

const overflowNavItems = primaryNavItems.filter((item) => item.wideOnly);

// Utility links grouped under the "Tools" dropdown.
const toolNavItems = [
  { href: "/prayer-times", labelKey: "prayerTimes", icon: Clock },
  { href: "/qibla", labelKey: "qibla", icon: Compass },
  { href: "/skills/quran-video", labelKey: "quranVideoSkill", icon: Clapperboard },
];

const isActive = (pathname: string, href: string) =>
  pathname === href || pathname.startsWith(href + "/");

export function Navbar() {
  const t = useTranslations("nav");
  const pathname = usePathname();
  const { theme, setTheme } = useTheme();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="theme-inverse sticky top-0 z-50 w-full border-b border-border/50 bg-background/95 backdrop-blur-md text-foreground">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        {/* Logo */}
        <Link
          href="/"
          className="flex items-center gap-2 font-semibold text-lg"
        >
          <span className="font-arabic text-2xl text-primary">ق</span>
          <span className="hidden sm:block">telawa</span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-0.5 lg:gap-1">
          {primaryNavItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "whitespace-nowrap px-2 lg:px-3 py-2 text-sm rounded-lg transition-colors",
                item.wideOnly && "hidden lg:block",
                isActive(pathname, item.href)
                  ? "bg-primary/10 text-primary font-medium"
                  : "text-muted-foreground hover:text-foreground hover:bg-muted"
              )}
            >
              {t(item.labelKey as keyof ReturnType<typeof t>)}
            </Link>
          ))}

          {/* Tools dropdown */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button
                className={cn(
                  "flex items-center gap-1 whitespace-nowrap px-2 lg:px-3 py-2 text-sm rounded-lg transition-colors outline-none",
                  toolNavItems.some((item) => isActive(pathname, item.href))
                    ? "bg-primary/10 text-primary font-medium"
                    : overflowNavItems.some((item) => isActive(pathname, item.href))
                      ? "bg-primary/10 text-primary font-medium lg:bg-transparent lg:text-muted-foreground lg:font-normal lg:hover:text-foreground lg:hover:bg-muted"
                      : "text-muted-foreground hover:text-foreground hover:bg-muted"
                )}
              >
                {t("tools" as keyof ReturnType<typeof t>)}
                <ChevronDown className="h-3.5 w-3.5" />
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              {overflowNavItems.map((item) => (
                <DropdownMenuItem key={item.href} asChild className="lg:hidden">
                  <Link
                    href={item.href}
                    className="flex items-center gap-2 cursor-pointer"
                  >
                    <item.icon className="h-4 w-4" />
                    {t(item.labelKey as keyof ReturnType<typeof t>)}
                  </Link>
                </DropdownMenuItem>
              ))}
              {toolNavItems.map((item) => (
                <DropdownMenuItem key={item.href} asChild>
                  <Link
                    href={item.href}
                    className="flex items-center gap-2 cursor-pointer"
                  >
                    {item.icon && <item.icon className="h-4 w-4" />}
                    {t(item.labelKey as keyof ReturnType<typeof t>)}
                  </Link>
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
        </nav>

        {/* Right actions */}
        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            aria-label="Toggle theme"
          >
            <Sun className="h-4 w-4 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
            <Moon className="absolute h-4 w-4 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
          </Button>

          {/* Mobile menu toggle */}
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </Button>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="border-t md:hidden overflow-hidden"
          >
            <nav className="container mx-auto px-4 py-3 flex flex-col gap-1">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={cn(
                    "flex items-center gap-2 px-3 py-2 text-sm rounded-lg",
                    pathname === item.href
                      ? "bg-primary/10 text-primary font-medium"
                      : "text-muted-foreground hover:text-foreground hover:bg-muted"
                  )}
                >
                  {item.icon && <item.icon className="h-4 w-4" />}
                  {t(item.labelKey as keyof ReturnType<typeof t>)}
                </Link>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
