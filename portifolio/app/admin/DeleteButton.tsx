"use client";

import { useId, useRef, useTransition } from "react";
import { unstable_rethrow } from "next/navigation";
import { Trash2 } from "lucide-react";
import { toast } from "@/src/lib/toast";

type DeleteButtonProps = {
  id: number;
  /** What is deleted, as it reads after "Delete". */
  what: string;
  /** What else goes with it. */
  effect?: string;
  remove: (form: FormData) => Promise<void>;
};

/** Asks first, in a window of our own instead of the browser's. */
export default function DeleteButton({ id, what, effect, remove }: DeleteButtonProps) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [pending, startTransition] = useTransition();
  const label = useId();

  const confirm = () =>
    startTransition(async () => {
      const form = new FormData();
      form.set("id", String(id));
      try {
        await remove(form);
        toast.success(`Deleted ${what}.`);
      } catch (error) {
        unstable_rethrow(error);
        toast.error(`Could not delete ${what}. Check your connection and try again.`);
      }
      dialog.current?.close();
    });

  return (
    <>
      <button
        type="button"
        onClick={() => dialog.current?.showModal()}
        className="min-h-11 cursor-pointer px-1 font-semibold text-alert hover:underline"
      >
        Delete<span className="sr-only"> {what}</span>
      </button>
      <dialog
        ref={dialog}
        aria-labelledby={`${label}-title`}
        aria-describedby={`${label}-text`}
        // A click on the dialog itself, not on something inside it, is a click on the backdrop.
        onClick={(event) => event.target === event.currentTarget && !pending && dialog.current?.close()}
        onCancel={(event) => pending && event.preventDefault()}
        className="popup glass m-auto w-[calc(100%-2rem)] max-w-md bg-deep p-0 text-text"
      >
        <div className="p-6 sm:p-8">
          <span className="grid size-12 place-items-center rounded-2xl bg-alert/15 text-alert">
            <Trash2 size={22} aria-hidden="true" />
          </span>
          <h2 id={`${label}-title`} className="display mt-5 break-words text-2xl">
            Delete {what}?
          </h2>
          <p id={`${label}-text`} className="mt-2 text-muted">
            {effect} You cannot undo this.
          </p>
          <div className="mt-7 grid grid-cols-2 gap-3">
            <button type="button" autoFocus disabled={pending} onClick={() => dialog.current?.close()} className="button">
              Cancel
            </button>
            <button type="button" disabled={pending} onClick={confirm} className="button button-danger">
              {pending ? "Deleting…" : "Delete"}
            </button>
          </div>
        </div>
      </dialog>
    </>
  );
}
