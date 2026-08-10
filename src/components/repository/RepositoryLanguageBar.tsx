import type { RepositoryLanguageStat } from "@/types";
import { formatPercent } from "@/lib/format";

interface RepositoryLanguageBarProps {
  languages: RepositoryLanguageStat[];
}

export function RepositoryLanguageBar({ languages }: RepositoryLanguageBarProps) {
  if (languages.length === 0) return null;

  return (
    <div>
      <div className="flex h-2 w-full overflow-hidden rounded-full">
        {languages.map((lang) => (
          <span
            key={lang.language}
            style={{ width: `${lang.percentage}%`, backgroundColor: lang.color }}
          />
        ))}
      </div>
      <div className="mt-3 flex flex-wrap gap-3">
        {languages.map((lang) => (
          <div
            key={lang.language}
            className="flex items-center gap-1.5 text-xs text-text-secondary"
          >
            <span
              className="h-2.5 w-2.5 shrink-0 rounded-full"
              style={{ backgroundColor: lang.color }}
            />
            <span className="text-text-primary">{lang.language}</span>
            <span>{formatPercent(lang.percentage)}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
