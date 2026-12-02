import { NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabaseAdmin";

export const dynamic = "force-dynamic";

// Chiamato ogni giorno da Vercel Cron (vedi vercel.json).
// Esegue una piccola query sul database così il progetto Supabase gratuito
// non viene messo in pausa per inattività. Non restituisce dati.
export async function GET() {
  const { error } = await supabaseAdmin.from("sales").select("*", { count: "exact", head: true });
  return NextResponse.json(
    { ok: !error, quando: new Date().toISOString(), errore: error?.message ?? null },
    { status: error ? 500 : 200, headers: { "Cache-Control": "no-store" } }
  );
}
