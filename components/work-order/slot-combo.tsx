"use client"

import { useEffect, useId, useRef, useState } from "react"

// One open slot on a quotation row (e.g. the sector for a template): type anything, or pick from
// suggestions in a list that opens right under the box. Replaces the browser's <datalist>, whose
// popup can't be styled and doesn't line up with the box.
export default function SlotCombo({
  label,
  placeholder,
  options,
  value,
  onChange,
  disabled,
}: {
  label: string
  placeholder: string
  options: string[]
  value: string
  onChange: (v: string) => void
  disabled?: boolean
}) {
  const id = useId()
  const listId = `${id}-list`
  const inputRef = useRef<HTMLInputElement>(null)
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState(-1)

  const q = value.trim().toLowerCase()
  // Typing filters the list; an exact pick (or an empty box) shows everything
  const matches = !q || options.some((o) => o.toLowerCase() === q) ? options : options.filter((o) => o.toLowerCase().includes(q))
  const show = open && !disabled && matches.length > 0

  // Keep the highlighted suggestion in view while moving with the arrow keys
  useEffect(() => {
    if (show && active >= 0) document.getElementById(`${listId}-${active}`)?.scrollIntoView({ block: "nearest" })
  }, [show, active, listId])

  function pick(o: string) {
    onChange(o)
    setOpen(false)
    setActive(-1)
  }

  return (
    <div className="slot" data-open={show || undefined}>
      <label htmlFor={id}>
        <span className="n">{label}</span>
        <input
          ref={inputRef}
          id={id}
          type="text"
          role="combobox"
          aria-expanded={show}
          aria-controls={listId}
          aria-autocomplete="list"
          aria-activedescendant={show && active >= 0 ? `${listId}-${active}` : undefined}
          placeholder={placeholder}
          maxLength={60}
          autoComplete="off"
          disabled={disabled}
          value={value}
          onFocus={() => setOpen(true)}
          onBlur={() => setOpen(false)}
          onChange={(e) => {
            onChange(e.target.value)
            setOpen(true)
            setActive(-1)
          }}
          onKeyDown={(e) => {
            if (e.key === "ArrowDown" || e.key === "ArrowUp") {
              e.preventDefault()
              setOpen(true)
              const step = e.key === "ArrowDown" ? 1 : -1
              setActive((a) => (matches.length ? (a + step + matches.length) % matches.length : -1))
            } else if (e.key === "Enter" && show && active >= 0) {
              e.preventDefault()
              pick(matches[active])
            } else if (e.key === "Escape") {
              setOpen(false)
            }
          }}
        />
        <button
          type="button"
          className="chev"
          tabIndex={-1}
          aria-label={`Show suggestions for ${label}`}
          disabled={disabled}
          onMouseDown={(e) => {
            e.preventDefault()
            if (show) setOpen(false)
            else {
              inputRef.current?.focus()
              setOpen(true)
            }
          }}
        >
          <svg viewBox="0 0 12 12" aria-hidden="true">
            <path d="M2.5 4.5 6 8l3.5-3.5" />
          </svg>
        </button>
      </label>
      {show && (
        // data-lenis-prevent: the site's smooth scroll (Lenis) would otherwise take the wheel and scroll the page
        <ul className="slot-list" id={listId} role="listbox" aria-label={`Suggestions for ${label}`} data-lenis-prevent>
          {matches.map((o, i) => (
            <li
              key={o}
              id={`${listId}-${i}`}
              role="option"
              aria-selected={o.toLowerCase() === q}
              data-active={i === active || undefined}
              onMouseDown={(e) => {
                e.preventDefault()
                pick(o)
              }}
              onMouseEnter={() => setActive(i)}
            >
              {o}
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
