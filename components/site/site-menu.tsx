"use client";
import Link from "next/link";
import { useEffect, useRef, type CSSProperties } from "react";
import { profile } from "@/lib/profile";
import { navLinks } from "./nav-links";

const shapes = ["qbr", "qtl", "qbl", "qtr", "ring"];

/* Phone menu: CSS shows the button only on narrow screens once the head script has added .js; without JavaScript
   the header keeps its Work and Contact links. The sheet is a modal <dialog>, so focus stays inside and returns to the button
   on close. The close button, Esc and every link close it with the sweep; a section link scrolls the page meanwhile. */
export function SiteMenu({ current }: { current?: "work" }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  // Closing plays the opening sweep backwards: the sheet shrinks into the top-right corner, then the dialog closes.
  const close = () => {
    const menu = dialog.current;
    if (!menu?.open || menu.dataset.closing !== undefined) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return menu.close();
    menu.dataset.closing = "";
    const sweep = menu.animate(
      { clipPath: ["circle(150% at 100% 0)", "circle(0 at 100% 0)"] },
      { duration: 450, easing: "cubic-bezier(.7, 0, .2, 1)", fill: "forwards" },
    );
    sweep.finished.finally(() => {
      delete menu.dataset.closing;
      menu.close();
      sweep.cancel(); // drop the held end frame so the next opening starts clean
    });
  };

  // Past the phone layout the header shows its own links again, so an open menu closes.
  useEffect(() => {
    const wide = matchMedia("(min-width: 761px)");
    const onChange = () => wide.matches && dialog.current?.close();
    wide.addEventListener("change", onChange);
    return () => wide.removeEventListener("change", onChange);
  }, []);

  return (
    <>
      <button
        className="icon-btn menu-btn"
        type="button"
        aria-haspopup="dialog"
        aria-controls="menu"
        onClick={() => {
          dialog.current?.showModal();
          closeButton.current?.focus();
        }}
      >
        <span className="sr">Menu</span>
        <span className="bars" aria-hidden="true"><i /><i /></span>
      </button>
      <dialog
        className="menu"
        id="menu"
        aria-label="Menu"
        ref={dialog}
        onCancel={(event) => {
          event.preventDefault(); // Esc: close with the sweep too
          close();
        }}
      >
        <div className="menu-top">
          <div className="wrap bar">
            <Link className="brand" href="/" aria-label={`${profile.name}, home`} onClick={close}>
              <span className="glyph sh qbr c-acc" aria-hidden="true" />
              {profile.name}
            </Link>
            <button className="icon-btn" type="button" onClick={close} ref={closeButton}>
              <span className="sr">Close menu</span>
              <span className="bars x" aria-hidden="true"><i /><i /></span>
            </button>
          </div>
        </div>
        <nav className="wrap menu-nav" aria-label="Menu">
          <ol>
            {navLinks.map((link, k) => {
              const inner = (
                <>
                  <span className="mono">{String(k + 1).padStart(2, "0")}</span>
                  {link.label}
                  <span className={`sh ${shapes[k]}`} aria-hidden="true" />
                </>
              );
              return (
                <li style={{ "--k": k } as CSSProperties} key={link.label}>
                  {link.page ? (
                    <Link href={link.href} aria-current={current === link.page ? "page" : undefined} onClick={close}>
                      {inner}
                    </Link>
                  ) : (
                    <a href={link.href} onClick={close}>{inner}</a>
                  )}
                </li>
              );
            })}
          </ol>
        </nav>
        <div className="wrap menu-foot">
          <a className="mail-s" href={`mailto:${profile.email}`} onClick={close}>
            {profile.email} <span aria-hidden="true">↗</span>
          </a>
          <ul className="mono">
            <li><a href={profile.github}>GitHub ↗</a></li>
            <li><a href={profile.linkedin}>LinkedIn ↗</a></li>
            {profile.resume && <li><a href={profile.resume} onClick={close}>Résumé ↗</a></li>}
          </ul>
        </div>
      </dialog>
    </>
  );
}
