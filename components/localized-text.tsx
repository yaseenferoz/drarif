"use client";

import { useLocale } from "./locale-provider";

export function LocalizedText({ text }: { text: string }) {
  return useLocale().t(text);
}
