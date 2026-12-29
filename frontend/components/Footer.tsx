"use client";

import { useEffect, useState } from "react";

export default function Footer() {
  const [year, setYear] = useState<number>(0);

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  const footerLinks = [
    { name: "Home", href: "/" },
    { name: "Dashboard", href: "/dashboard" },
    { name: "Voice Intake", href: "/intake" },
    { name: "Login", href: "/login" },
    { name: "Privacy", href: "#" },
    { name: "Terms", href: "#" },
  ];

  const socials = [
    { name: "GitHub", href: "https://github.com/Sachinsingh7906/opd-voice-copilot", icon: "github" },
    { name: "Twitter", href: "#", icon: "twitter" },
    { name: "LinkedIn", href: "#", icon: "linkedin" },
  ];

  const SocialIcon = ({ name }: { name: string }) => {
    const icons: Record<string, React.ReactElement> = {
      github: (
        <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.762-1.604-2.665-.3-5.466-1.332-5.466-1.332-1.47-1.017.097-.997.097-.997 1.253.143 1.947 1.584 1.947 1.584 1.48 2.348 3.304 1.67 3.304 1.67 1.055 1.477 3.112 1.066 4.138.786.786-.656 1.48-1.37 2.175-1.733C9.82 17.238 12 15.286 12 12c0-2.167-1.028-4.065-2.448-5.366.6-.152 1.198-.763 1.198-1.687 0-.419-.138-.811-.346-1.136-.143-.326-.326-.78-.43-1.168-.13-.33-.26-.655-.383-.993-.005-.033-.012-.065-.019-.102 0-.043.006-.085.02-.135.163-.572.523-1.02.946-1.314-.202-.062-.434-.2-.692-.288-.09-.195-.145-.395-.145-.606 0-.141.047-.272.129-.398.446-.692 1.4-1.162 2.43-.993C14.934 4.52 16.3 5.546 16.3 6.693c0 .926.595 1.532 1.198 1.687 1.42 1.301 2.448 3.199 2.448 5.366 0 3.293-2.18 5.241-3.79 5.995.29.259.55.595.55 1.018 0 .732-.012 1.33-.012 1.51 0 .318.22.696.826.577C20.565 21.797 24 17.3 24 12.298c0-6.627-5.373-12-12-12" />
        </svg>
      ),
      twitter: (
        <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M8.29 20.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0022 5.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 001.27 5.477A4.072 4.072 0 012.8 9.713v.052a4.105 4.105 0 003.292 4.022 4.095 4.095 0 01-1.853-.07 4.108 4.108 0 003.834 2.85A8.233 8.233 0 012 18.407a11.616 11.616 0 006.29 1.84" />
        </svg>
      ),
      linkedin: (
        <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
        </svg>
      ),
    };
    return <>{icons[name]}</>;
  };

  return (
    <footer className="border-t border-gray-200 bg-white pt-10 pb-12 dark:border-gray-800 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="md:flex md:justify-between gap-8">
          <div className="space-y-6">
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-indigo-600 text-white font-bold text-sm shadow-sm">
                O
              </div>
              <span className="text-xl font-bold tracking-tight text-gray-900 dark:text-white">
                OPD Voice Copilot
              </span>
            </div>
            <p className="text-sm text-gray-500 dark:text-gray-400 max-w-xs">
              Voice-assisted OPD patient intake &amp; queue copilot. Frontend
              skeleton for Week 2 of the TBI-GEU internship.
            </p>
            <div className="flex gap-4">
              {socials.map((s) => (
                <a
                  key={s.name}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-md text-gray-400 hover:text-indigo-600 hover:bg-indigo-50 dark:text-gray-500 dark:hover:text-indigo-400 dark:hover:bg-indigo-900/30 transition-colors"
                  aria-label={s.name}
                >
                  <SocialIcon name={s.icon} />
                </a>
              ))}
            </div>
          </div>
          <div className="grid grid-cols-2 gap-8 sm:gap-12 md:grid-cols-4 border-t md:border-t-0 md:border-l pt-8 md:pt-0">
            <div className="space-y-4">
              <h3 className="text-sm font-semibold text-gray-900 dark:text-white tracking-tighter uppercase">
                Product
              </h3>
              <ul className="space-y-2 text-sm text-gray-500 dark:text-gray-400">
                {footerLinks
                  .filter((_, i) => i < 3)
                  .map((link) => (
                    <li key={link.name}>
                      <a
                        href={link.href}
                        className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
                      >
                        {link.name}
                      </a>
                    </li>
                  ))}
              </ul>
            </div>
            <div className="space-y-4">
              <h3 className="text-sm font-semibold text-gray-900 dark:text-white tracking-tighter uppercase">
                Resources
              </h3>
              <ul className="space-y-2 text-sm text-gray-500 dark:text-gray-400">
                {footerLinks
                  .filter((_, i) => i >= 3)
                  .map((link) => (
                    <li key={link.name}>
                      <a
                        href={link.href}
                        className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
                      >
                        {link.name}
                      </a>
                    </li>
                  ))}
              </ul>
            </div>
          </div>
        </div>
        <div className="mt-12 border-t border-gray-200 pt-8 md:flex md:items-center md:justify-between gap-4 dark:border-gray-800">
          <p className="text-sm text-gray-500 dark:text-gray-400">
            &copy; {year} OPD Voice Copilot. All rights
            reserved.
          </p>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            Frontend UI skeleton — no backend APIs, AI/voice logic, or auth
            persistence.
          </p>
        </div>
      </div>
    </footer>
  );
}
