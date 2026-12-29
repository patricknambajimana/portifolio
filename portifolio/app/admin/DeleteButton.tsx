"use client";

export default function DeleteButton({ what }: { what: string }) {
  return (
    <button
      type="submit"
      className="min-h-11 cursor-pointer px-1 font-semibold text-alert hover:underline"
      onClick={(event) => {
        if (!window.confirm(`Delete ${what}? This cannot be undone.`)) event.preventDefault();
      }}
    >
      Delete<span className="sr-only"> {what}</span>
    </button>
  );
}
