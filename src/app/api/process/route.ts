import { NextRequest, NextResponse } from "next/server";
export const runtime = "nodejs";

export async function POST(req: NextRequest) {
  const { input } = await req.json();
  let valid = true; let error = "";
  try { new RegExp(input); } catch (e) { valid = false; error = e instanceof Error ? e.message : "invalid regex"; }
  // crude ReDoS heuristic: nested quantifiers
  const redosRisk = /\([^)]*[*+]\)[*+]|\.\*.*\.\*|\(.+\+.+\).+|\([^)]*\|[^)]*\)\+/.test(input);
  return NextResponse.json({ input, processed: { valid, error, redosRisk } });
}
