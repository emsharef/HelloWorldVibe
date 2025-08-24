"use client";

import { useState } from "react";
import styles from "./page.module.css";
import { supabase, isSupabaseConfigured } from "@/lib/supabaseClient";

export default function Home() {
  const [status, setStatus] = useState<string | null>(null);
  const configured = isSupabaseConfigured();

  const saveGreeting = async () => {
    setStatus("Saving...");
    try {
      if (!supabase) {
        setStatus(
          "Supabase is not configured. Set NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY in .env.local"
        );
        return;
      }

      const { data, error } = await supabase
        .from("greetings")
        .insert({ message: "Hello, World!" })
        .select("id, inserted_at")
        .single();

      if (error) {
        setStatus(`Error: ${error.message}`);
      } else {
        setStatus(`Saved! id=${(data as any)?.id ?? "?"}`);
      }
    } catch (err: any) {
      setStatus(`Error: ${err?.message ?? String(err)}`);
    }
  };

  return (
    <div className={styles.page} style={{ alignItems: "center" }}>
      <main className={styles.main} style={{ alignItems: "center" }}>
        <h1>Hello, World!</h1>
        <button
          className={styles.primary}
          onClick={saveGreeting}
          disabled={!configured}
          style={{ marginTop: 16 }}
        >
          Save greeting to Supabase
        </button>
        {!configured && (
          <p style={{ color: "#b00", marginTop: 8 }}>
            Configure NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY in .env.local, then restart the dev server.
          </p>
        )}
        {status && <p style={{ marginTop: 12 }}>{status}</p>}
      </main>
    </div>
  );
}
