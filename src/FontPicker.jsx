import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { FiCheck, FiChevronDown, FiSearch } from "react-icons/fi";
import "./fonts.css";
import "./FontPicker.css";

const families = [
  "Helvetica",
  ...[
    "Inter",
    "DM Sans",
    "Space Grotesk",
    "Manrope",
    "Plus Jakarta Sans",
    "Outfit",
    "Poppins",
    "Montserrat",
    "Roboto",
    "Open Sans",
    "Lato",
    "Nunito Sans",
    "Work Sans",
    "Raleway",
    "Rubik",
    "Urbanist",
    "Sora",
    "Figtree",
    "Geist",
    "Onest",
    "Barlow",
    "IBM Plex Sans",
    "Source Sans 3",
    "Oswald",
    "Playfair Display",
    "Lora",
    "Merriweather",
    "Source Serif 4",
    "Fraunces",
    "Roboto Slab",
    "JetBrains Mono",
    "Space Mono",
  ],
];
const storage = "portfolio-font";
function initialFont() {
  try {
    const saved = window.localStorage.getItem(storage);
    if (families.includes(saved)) return saved;
  } catch {}
  return families[0];
}
function fontStack(name) {
  if (name === "Helvetica")
    return '"Portfolio Helvetica", Helvetica, "Helvetica Neue", Arial, sans-serif';
  return '"' + name + '", Helvetica, Arial, sans-serif';
}

export default function FontPicker({ onOpen }) {
  const [saved, save] = useState(initialFont);
  const [open, setOpen] = useState(false);
  const [search, filter] = useState("");
  const [active, setActive] = useState(saved);
  const root = useRef(null);
  const trigger = useRef(null);
  const input = useRef(null);
  const list = useRef(null);
  const matches = families.filter((name) =>
    name.toLowerCase().includes(search.toLowerCase().trim()),
  );
  const shown = open && active ? active : saved;
  useLayoutEffect(() => {
    const html = document.documentElement;
    html.style.setProperty("--type", fontStack(shown));
    html.dataset.font = shown;
  }, [shown]);
  useLayoutEffect(() => {
    if (!open) return;
    input.current.focus({ preventScroll: true });
    const outside = (e) => {
      if (!root.current?.contains(e.target)) setOpen(false);
    };
    document.addEventListener("pointerdown", outside);
    document.addEventListener("focusin", outside);
    return () => {
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("focusin", outside);
    };
  }, [open]);
  useLayoutEffect(() => {
    const menu = list.current;
    const option = menu?.querySelector("[data-active=true]");
    if (!option) return;
    const top = option.offsetTop,
      bottom = top + option.offsetHeight;
    if (top < menu.scrollTop) menu.scrollTop = top;
    else if (bottom > menu.scrollTop + menu.clientHeight)
      menu.scrollTop = bottom - menu.clientHeight;
  }, [open, active, search]);
  function close() {
    setOpen(false);
    trigger.current.focus({ preventScroll: true });
  }
  function choose(name) {
    save(name);
    try {
      window.localStorage.setItem(storage, name);
    } catch {}
    close();
  }
  function keydown(e) {
    if (e.key === "Escape") {
      e.preventDefault();
      e.stopPropagation();
      close();
      return;
    }
    if (!matches.length) return;
    if (e.key === "Enter") {
      e.preventDefault();
      choose(active);
      return;
    }
    if (!["ArrowDown", "ArrowUp"].includes(e.key)) return;
    e.preventDefault();
    const index = matches.indexOf(active);
    setActive(
      matches[
        (index + (e.key === "ArrowDown" ? 1 : -1) + matches.length) %
          matches.length
      ],
    );
  }
  return (
    <div className="fontPicker" ref={root}>
      <button
        className="fontTrigger"
        ref={trigger}
        type="button"
        aria-label={"Choose font, " + shown}
        title={"Choose font · " + shown}
        aria-expanded={open}
        aria-haspopup="listbox"
        onClick={() => {
          if (open) {
            close();
            return;
          }
          onOpen();
          filter("");
          setActive(saved);
          setOpen(true);
        }}
      >
        <span aria-hidden="true">Aa</span>
        <span className="fontName">{shown}</span>
        <FiChevronDown />
      </button>
      {open && (
        <div className="fontPanel" data-lenis-prevent="">
          <div className="fontSearch">
            <FiSearch />
            <input
              ref={input}
              role="combobox"
              aria-label="Search fonts"
              aria-autocomplete="list"
              aria-expanded="true"
              aria-controls="fontOptions"
              aria-activedescendant={
                active ? "type-" + families.indexOf(active) : undefined
              }
              placeholder="Search fonts"
              value={search}
              autoComplete="off"
              onKeyDown={keydown}
              onChange={(e) => {
                const value = e.target.value;
                filter(value);
                setActive(
                  families.find((name) =>
                    name.toLowerCase().includes(value.trim().toLowerCase()),
                  ) || "",
                );
                list.current.scrollTop = 0;
              }}
            />
            <span>{matches.length}</span>
          </div>
          <div
            role="listbox"
            id="fontOptions"
            aria-label="Portfolio fonts"
            ref={list}
          >
            {matches.map((name) => (
              <button
                key={name}
                type="button"
                id={"type-" + families.indexOf(name)}
                role="option"
                aria-selected={name === saved}
                data-active={name === active}
                style={{ fontFamily: fontStack(name) }}
                tabIndex={-1}
                onMouseDown={(e) => e.preventDefault()}
                onClick={() => choose(name)}
              >
                {name}
                {name === saved && <FiCheck aria-hidden="true" />}
              </button>
            ))}
          </div>
          {!matches.length && (
            <div className="noFonts" role="status">
              No fonts found
            </div>
          )}
          <div className="fontBottom">
            <span>↑ ↓ Preview · Enter to keep</span>
            <button type="button" onClick={() => choose("Helvetica")}>
              Reset
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
