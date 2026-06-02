"use client";

import { useEffect, useState } from "react";

/**
 * Live clock in the visitor's local time, e.g. "10:12 AM PST".
 *
 * The device timezone (via Intl) is the most reliable locale signal:
 * always present, correct behind VPNs, and needs no geolocation
 * permission prompt or IP-lookup service. Geolocation would only beat it
 * when the device clock itself is set to the wrong zone — not worth a
 * permission popup for a clock.
 */
export function LocalClock() {
  const [label, setLabel] = useState("");

  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-US", {
      hour: "numeric",
      minute: "2-digit",
      timeZoneName: "short",
    });
    // String state: React bails out of re-renders until the minute flips.
    const update = () => setLabel(fmt.format(new Date()));
    update();
    const timer = setInterval(update, 10_000);
    return () => clearInterval(timer);
  }, []);

  // Server markup carries a placeholder; the real time only exists on the
  // visitor's machine, so it fills in on mount.
  return <span suppressHydrationWarning>{label || "··:··"}</span>;
}
