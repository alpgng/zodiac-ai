import { NextRequest, NextResponse } from "next/server";
import { Ratelimit } from "@upstash/ratelimit";
import { Redis } from "@upstash/redis";

const redis = Redis.fromEnv();

const ratelimit = new Ratelimit({
  redis,
  limiter: Ratelimit.slidingWindow(5, "60 s"),
  prefix: "rl:free:first-reading",
});

export async function proxy(req: NextRequest) {
  if (req.method !== "POST") {
    return NextResponse.next();
  }

  const forwardedFor = req.headers.get("x-forwarded-for");
  const ip = forwardedFor?.split(",")[0]?.trim() ?? req.headers.get("x-real-ip") ?? "unknown";

  const { success, reset, remaining } = await ratelimit.limit(ip);

  if (!success) {
    const retryAfterSeconds = Math.max(0, Math.ceil((reset - Date.now()) / 1000));

    const res = NextResponse.json({ error: "RATE_LIMITED" }, { status: 429 });
    res.headers.set("Retry-After", retryAfterSeconds.toString());
    res.headers.set("X-RateLimit-Limit", "5");
    res.headers.set("X-RateLimit-Remaining", String(remaining));
    return res;
  }

  return NextResponse.next();
}

export const config = {
  matcher: "/api/free/first-reading",
};
