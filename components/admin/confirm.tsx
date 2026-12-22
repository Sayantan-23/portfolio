"use client";
import { useEffect, useRef } from "react";

/** A modal question with a destructive confirm button. Esc and Cancel close it. */
export function Confirm({
  title,
  text,
  action,
  busy,
  onConfirm,
  onClose,
}: {
  title: string;
  text: string;
  action: string;
  busy?: boolean;
  onConfirm: () => void;
  onClose: () => void;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => dialog.current?.showModal(), []);
  return (
    <dialog className="ad-dialog" ref={dialog} onClose={onClose} aria-labelledby="confirm-title">
      <div className="ad-dialog-body">
        <h2 id="confirm-title">{title}</h2>
        <p>{text}</p>
      </div>
      <div className="ad-dialog-foot">
        <button className="ad-btn" type="button" onClick={() => dialog.current?.close()} autoFocus>
          Cancel
        </button>
        <button className="ad-btn danger solid" type="button" onClick={onConfirm} disabled={busy}>
          {busy ? "Working…" : action}
        </button>
      </div>
    </dialog>
  );
}
