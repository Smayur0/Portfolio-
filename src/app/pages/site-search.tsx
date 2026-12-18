"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Search } from "lucide-react";
import { Dialog } from "radix-ui";
import type { SearchItem } from "@/features/data/search-items";
import { cn } from "@/features/utills/utils";

type SearchPanelProps = {
  items: SearchItem[];
  onSelect: (item: SearchItem) => void;
};

const SearchPanel = ({ items, onSelect }: SearchPanelProps) => {
  const [query, setQuery] = useState("");
  const [index, setIndex] = useState(0);

  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  const results = items.filter((item) => {
    const text =
      `${item.label} ${item.group} ${item.keywords ?? ""}`.toLowerCase();
    return words.every((word) => text.includes(word));
  });

  const move = (next: number) => {
    if (!results.length) return;
    const wrapped = (next + results.length) % results.length;
    setIndex(wrapped);
    document
      .getElementById(`search-option-${wrapped}`)
      ?.scrollIntoView({ block: "nearest" });
  };

  const onKeyDown = (event: React.KeyboardEvent) => {
    if (event.nativeEvent.isComposing) return;
    if (event.key === "ArrowDown") {
      event.preventDefault();
      move(index + 1);
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      move(index - 1);
    } else if (event.key === "Enter" && results[index]) {
      event.preventDefault();
      onSelect(results[index]);
    }
  };

  return (
    <>
      <div className="border-border flex items-center gap-3 border-b px-4">
        <Search className="text-muted-foreground size-4 shrink-0" />
        <input
          role="combobox"
          aria-label="Search the site"
          aria-expanded="true"
          aria-controls="search-results"
          aria-activedescendant={
            results.length ? `search-option-${index}` : undefined
          }
          autoComplete="off"
          placeholder="Search pages, projects and blogs"
          value={query}
          onChange={(event) => {
            setQuery(event.target.value);
            setIndex(0);
          }}
          onKeyDown={onKeyDown}
          className="text-foreground placeholder:text-muted-foreground h-13 w-full bg-transparent text-base outline-none"
        />
      </div>
      <ul
        id="search-results"
        role="listbox"
        aria-label="Results"
        className="max-h-80 overflow-y-auto p-2"
      >
        {results.map((item, i) => (
          <li
            key={`${item.group}-${item.label}`}
            id={`search-option-${i}`}
            role="option"
            aria-selected={i === index}
            onMouseMove={() => setIndex(i)}
            onClick={() => onSelect(item)}
            className={cn(
              "flex cursor-pointer items-center justify-between gap-4 rounded-lg px-3 py-2.5 text-sm",
              i === index && "bg-accent",
            )}
          >
            <span className="text-foreground min-w-0 truncate">
              {item.label}
            </span>
            <span className="text-muted-foreground shrink-0 text-xs">
              {item.group}
            </span>
          </li>
        ))}
      </ul>
      {!results.length && (
        <p role="status" className="text-muted-foreground px-5 pb-6 text-sm">
          No results for “{query}”. Try a project name or a technology.
        </p>
      )}
    </>
  );
};

/** Search pill for the desktop header. Opens with a click or Ctrl/Cmd + K. */
const SiteSearch = ({ items }: { items: SearchItem[] }) => {
  const router = useRouter();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (
        (event.ctrlKey || event.metaKey) &&
        !event.shiftKey &&
        !event.altKey &&
        event.key.toLowerCase() === "k"
      ) {
        event.preventDefault();
        setOpen((value) => !value);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Trigger
        aria-label="Search"
        aria-keyshortcuts="Control+K Meta+K"
        className="border-border bg-muted/40 text-muted-foreground hover:text-foreground hover:bg-muted hidden h-9 cursor-pointer items-center gap-2 rounded-full border px-2.5 text-sm transition-colors md:inline-flex lg:pr-1.5 lg:pl-3"
      >
        <Search className="size-3.5" />
        <span className="hidden lg:inline">Search</span>
        <kbd className="bg-muted text-muted-foreground hidden rounded-full px-2 py-0.5 font-sans text-xs font-medium lg:inline">
          Ctrl K
        </kbd>
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className="data-[state=open]:animate-in data-[state=open]:fade-in-0 fixed inset-0 z-50 bg-black/50 backdrop-blur-xs" />
        <Dialog.Content
          aria-describedby={undefined}
          className="border-border bg-popover data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:zoom-in-98 fixed top-[15vh] left-1/2 z-50 w-[calc(100%-2rem)] max-w-lg -translate-x-1/2 overflow-hidden rounded-2xl border shadow-2xl outline-none"
        >
          <Dialog.Title className="sr-only">Search</Dialog.Title>
          <SearchPanel
            items={items}
            onSelect={(item) => {
              setOpen(false);
              router.push(item.href);
            }}
          />
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
};

export default SiteSearch;
