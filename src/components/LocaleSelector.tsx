"use client";

import { useLocale, useDefaultLocale } from "gt-next/client";
import { usePathname, useRouter } from "next/navigation";

const localeNames: Record<string, string> = {
  en: "English",
  es: "Espanol",
  fr: "Francais",
  ja: "Japanese",
  zh: "Chinese",
};

export default function LocaleSelector() {
  const locale = useLocale();
  const defaultLocale = useDefaultLocale();
  const pathname = usePathname();
  const router = useRouter();

  const locales = [defaultLocale, "es", "fr", "ja", "zh"];

  const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const newLocale = e.target.value;
    const segments = pathname.split("/");
    if (locales.includes(segments[1])) {
      segments[1] = newLocale;
    } else {
      segments.splice(1, 0, newLocale);
    }
    router.push(segments.join("/"));
  };

  return (
    <select
      value={locale}
      onChange={handleChange}
      className="bg-[#1f1f1f] text-neutral-300 text-sm border border-neutral-700 rounded px-2 py-1 hover:border-neutral-500 focus:outline-none focus:border-[#E50914] transition-colors"
    >
      {locales.map((l) => (
        <option key={l} value={l}>
          {localeNames[l] || l}
        </option>
      ))}
    </select>
  );
}
