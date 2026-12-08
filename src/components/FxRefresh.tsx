"use client";

import { useEffect } from "react";
import { refreshRates } from "@/lib/currency";

/** Refreshes ECB exchange rates once per page load; renders nothing. */
export default function FxRefresh() {
  useEffect(() => {
    void refreshRates();
  }, []);
  return null;
}
