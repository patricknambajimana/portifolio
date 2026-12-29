"use client";

export default function AdminError() {
  return (
    <main className="mx-auto max-w-xl p-6 pt-24">
      <div className="glass p-8">
        <h1 className="display text-3xl">This page did not load</h1>
        <p className="mt-3 text-muted">
          The dashboard could not get its data. Check your internet connection, then try again.
        </p>
        <button type="button" onClick={() => window.location.reload()} className="button button-solid mt-6">
          Try again
        </button>
      </div>
    </main>
  );
}
