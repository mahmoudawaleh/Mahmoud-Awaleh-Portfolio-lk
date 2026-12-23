import { NextResponse } from "next/server"

import { identity } from "@/lib/identity"

export const dynamic = "force-static"

export function GET() {
  return NextResponse.json(identity, {
    headers: {
      "Cache-Control": "public, max-age=3600, s-maxage=86400",
    },
  })
}
