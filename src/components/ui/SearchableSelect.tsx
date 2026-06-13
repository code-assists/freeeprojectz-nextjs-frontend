"use client";

// =============================================================================
// FreeProjectz — Searchable Select Component
// =============================================================================
// A searchable dropdown with portal rendering, keyboard navigation,
// mobile-friendly touch support, and ARIA accessibility.
// Used for Country, ISD Code, and Technology selectors.
//
// ARCHITECTURE:
// - Portal renders via createPortal to document.body
// - Position is calculated as `position: fixed` using getBoundingClientRect()
//   (viewport-relative, no scroll offset needed)
// - Outside-click uses a rAF-delayed listener to avoid race with trigger click
// - All option IDs are sanitized for valid HTML
// =============================================================================

import {
  useState,
  useRef,
  useEffect,
  useCallback,
  useMemo,
  useSyncExternalStore,
  useId,
  type KeyboardEvent,
} from "react";
import { createPortal } from "react-dom";
import { ChevronDown, Search, X, Check } from "lucide-react";
import { cn } from "@/lib/utils";

export interface SelectOption {
  value: string;
  label: string;
}

interface SearchableSelectProps {
  options: SelectOption[];
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  label?: string;
  error?: string;
  id?: string;
  allowCustom?: boolean;
  disabled?: boolean;
}

interface DropdownPosition {
  top: number;
  left: number;
  width: number;
  direction: "down" | "up";
}

/** Sanitize a value string for use as an HTML id attribute */
function sanitizeId(value: string): string {
  return value.replace(/[^a-zA-Z0-9_-]/g, "_");
}

const emptySubscribe = () => () => {};

export function SearchableSelect({
  options,
  value,
  onChange,
  placeholder = "Select...",
  label,
  error,
  id,
  allowCustom = false,
  disabled = false,
}: SearchableSelectProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [highlightedIndex, setHighlightedIndex] = useState(0);
  const [position, setPosition] = useState<DropdownPosition | null>(null);
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
  const listId = useId();

  const triggerRef = useRef<HTMLButtonElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);
  // Track whether a trigger click is in progress to prevent
  // the outside-click handler from racing with it
  const isClickingTriggerRef = useRef(false);

  // Filter options with memoization
  const filteredOptions = useMemo(() => {
    if (!search) return options;
    const lower = search.toLowerCase();
    return options.filter((opt) => opt.label.toLowerCase().includes(lower));
  }, [options, search]);

  // Calculate dropdown position relative to viewport (for position: fixed)
  const updatePosition = useCallback(() => {
    if (!triggerRef.current) return;
    const rect = triggerRef.current.getBoundingClientRect();
    const spaceBelow = window.innerHeight - rect.bottom;
    const spaceAbove = rect.top;
    const dropdownHeight = 280; // max-h estimate

    const direction =
      spaceBelow < dropdownHeight && spaceAbove > spaceBelow ? "up" : "down";

    setPosition({
      top:
        direction === "down"
          ? rect.bottom + 4
          : rect.top - dropdownHeight - 4,
      left: rect.left,
      width: rect.width,
      direction,
    });
  }, []);

  // Open handler
  const handleOpen = useCallback(() => {
    if (disabled) return;
    updatePosition();
    setIsOpen(true);
    setSearch("");
    setHighlightedIndex(0);
    // Focus search input after render
    requestAnimationFrame(() => {
      inputRef.current?.focus();
    });
  }, [disabled, updatePosition]);

  // Close handler
  const handleClose = useCallback(() => {
    setIsOpen(false);
    setSearch("");
  }, []);

  // Select handler
  const handleSelect = useCallback(
    (optionValue: string) => {
      onChange(optionValue);
      handleClose();
      // Return focus to trigger
      requestAnimationFrame(() => {
        triggerRef.current?.focus();
      });
    },
    [onChange, handleClose]
  );

  // Close on outside click — registered with a rAF delay so the opening
  // click event doesn't immediately trigger the close handler
  useEffect(() => {
    if (!isOpen) return;

    let listenerAdded = false;

    const handleOutsideClick = (e: MouseEvent | TouchEvent) => {
      // If the trigger button is being clicked, let its onClick handle toggling
      if (isClickingTriggerRef.current) return;

      const target = e.target as Node;
      if (
        triggerRef.current?.contains(target) ||
        dropdownRef.current?.contains(target)
      ) {
        return;
      }
      handleClose();
    };

    const rafId = requestAnimationFrame(() => {
      document.addEventListener("mousedown", handleOutsideClick);
      document.addEventListener("touchstart", handleOutsideClick);
      listenerAdded = true;
    });

    return () => {
      cancelAnimationFrame(rafId);
      if (listenerAdded) {
        document.removeEventListener("mousedown", handleOutsideClick);
        document.removeEventListener("touchstart", handleOutsideClick);
      }
    };
  }, [isOpen, handleClose]);

  // Update position on scroll/resize while open
  useEffect(() => {
    if (!isOpen) return;
    const handleReposition = () => updatePosition();
    window.addEventListener("scroll", handleReposition, { passive: true, capture: true });
    window.addEventListener("resize", handleReposition, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleReposition, { capture: true });
      window.removeEventListener("resize", handleReposition);
    };
  }, [isOpen, updatePosition]);

  // Scroll highlighted item into view
  useEffect(() => {
    if (isOpen && listRef.current) {
      const item = listRef.current.children[highlightedIndex] as HTMLElement;
      item?.scrollIntoView({ block: "nearest" });
    }
  }, [highlightedIndex, isOpen]);

  // Close on Escape at document level
  useEffect(() => {
    if (!isOpen) return;
    const handleEsc = (e: globalThis.KeyboardEvent) => {
      if (e.key === "Escape") handleClose();
    };
    document.addEventListener("keydown", handleEsc);
    return () => document.removeEventListener("keydown", handleEsc);
  }, [isOpen, handleClose]);

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    switch (e.key) {
      case "ArrowDown":
        e.preventDefault();
        setHighlightedIndex((prev) =>
          Math.min(prev + 1, filteredOptions.length - 1)
        );
        break;
      case "ArrowUp":
        e.preventDefault();
        setHighlightedIndex((prev) => Math.max(prev - 1, 0));
        break;
      case "Enter":
        e.preventDefault();
        if (filteredOptions[highlightedIndex]) {
          handleSelect(filteredOptions[highlightedIndex].value);
        } else if (allowCustom && search.trim()) {
          handleSelect(search.trim());
        }
        break;
      case "Escape":
        e.preventDefault();
        handleClose();
        break;
      case "Tab":
        handleClose();
        break;
    }
  };

  // Handle trigger keyboard
  const handleTriggerKeyDown = (e: KeyboardEvent<HTMLButtonElement>) => {
    if (e.key === "ArrowDown" || e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      handleOpen();
    }
  };

  // Handle trigger click with race-condition guard
  const handleTriggerClick = useCallback(() => {
    isClickingTriggerRef.current = true;
    if (isOpen) {
      handleClose();
    } else {
      handleOpen();
    }
    // Reset the flag after the event loop completes
    requestAnimationFrame(() => {
      isClickingTriggerRef.current = false;
    });
  }, [isOpen, handleClose, handleOpen]);

  // Get display label for current value
  const selectedOption = options.find((opt) => opt.value === value);
  const displayLabel = selectedOption?.label || value || "";

  // Dropdown portal content
  const dropdownContent =
    isOpen && position && mounted
      ? createPortal(
          <div
            ref={dropdownRef}
            className="fixed z-[9999]"
            style={{
              top: position.top,
              left: position.left,
              width: position.width,
            }}
          >
            <div
              className={cn(
                "bg-white border border-slate-200 rounded-xl shadow-xl shadow-slate-900/10 overflow-hidden animate-scaleIn",
                position.direction === "up" && "origin-bottom"
              )}
            >
              {/* Search Input */}
              <div className="p-2 border-b border-slate-100">
                <div className="relative">
                  <Search
                    size={14}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
                  />
                  <input
                    ref={inputRef}
                    type="text"
                    value={search}
                    onChange={(e) => {
                      setSearch(e.target.value);
                      setHighlightedIndex(0);
                    }}
                    onKeyDown={handleKeyDown}
                    placeholder="Search..."
                    className="w-full pl-8 pr-8 py-2 text-sm bg-slate-50 border border-slate-200 rounded-lg outline-none focus:border-sky-400 transition-colors"
                    role="combobox"
                    aria-expanded={isOpen}
                    aria-controls={isOpen ? `${listId}-list` : undefined}
                    aria-autocomplete="list"
                    aria-activedescendant={
                      filteredOptions[highlightedIndex]
                        ? `select-option-${sanitizeId(filteredOptions[highlightedIndex].value)}`
                        : undefined
                    }
                  />
                  {search && (
                    <button
                      type="button"
                      onClick={() => setSearch("")}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                    >
                      <X size={14} />
                    </button>
                  )}
                </div>
              </div>

              {/* Options List */}
              <ul
                ref={listRef}
                id={`${listId}-list`}
                className="max-h-48 overflow-y-auto py-1"
                role="listbox"
                aria-label={label || "Options"}
              >
                {filteredOptions.length > 0 ? (
                  filteredOptions.map((option, index) => {
                    const isSelected = option.value === value;
                    const isHighlighted = index === highlightedIndex;
                    return (
                      <li
                        key={`${option.value}-${index}`}
                        id={`select-option-${sanitizeId(option.value)}`}
                        role="option"
                        aria-selected={isSelected}
                        onClick={() => handleSelect(option.value)}
                        onPointerDown={(e) => e.preventDefault()}
                        className={cn(
                          "px-4 py-2.5 text-sm cursor-pointer transition-colors flex items-center justify-between gap-2",
                          isHighlighted && "bg-sky-50 text-sky-700",
                          isSelected &&
                            !isHighlighted &&
                            "bg-sky-50/50 text-sky-700",
                          !isHighlighted &&
                            !isSelected &&
                            "text-slate-600 hover:bg-slate-50"
                        )}
                      >
                        <span className="truncate">{option.label}</span>
                        {isSelected && (
                          <Check
                            size={14}
                            className="text-sky-500 flex-shrink-0"
                          />
                        )}
                      </li>
                    );
                  })
                ) : (
                  <li className="px-4 py-3 text-sm text-slate-400 text-center">
                    {allowCustom && search.trim()
                      ? `Press Enter to add "${search.trim()}"`
                      : "No results found"}
                  </li>
                )}
              </ul>
            </div>
          </div>,
          document.body
        )
      : null;

  return (
    <div id={id}>
      {label && (
        <label className="block text-sm font-medium text-slate-700 mb-2">
          {label}
        </label>
      )}

      {/* Trigger Button */}
      <button
        ref={triggerRef}
        type="button"
        onClick={handleTriggerClick}
        onKeyDown={handleTriggerKeyDown}
        disabled={disabled}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        aria-label={label || placeholder}
        className={cn(
          "w-full px-4 py-3 bg-white border rounded-xl text-sm text-left flex items-center justify-between gap-2 outline-none transition-all",
          error
            ? "border-red-400 focus:border-red-500 focus:ring-2 focus:ring-red-100"
            : "border-slate-200 hover:border-slate-300 focus:border-sky-400 focus:ring-2 focus:ring-sky-100",
          disabled && "opacity-50 cursor-not-allowed",
          !displayLabel && "text-slate-400"
        )}
      >
        <span className="truncate">{displayLabel || placeholder}</span>
        <ChevronDown
          size={16}
          className={cn(
            "text-slate-400 transition-transform flex-shrink-0",
            isOpen && "rotate-180"
          )}
        />
      </button>

      {/* Error */}
      {error && <p className="text-red-500 text-xs mt-1">{error}</p>}

      {/* Portal Dropdown */}
      {dropdownContent}
    </div>
  );
}
