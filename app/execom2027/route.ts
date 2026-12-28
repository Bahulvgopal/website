import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.redirect(
    "https://forms.gle/v5uJXkjmSxvmthSG7",
    307
  );
}