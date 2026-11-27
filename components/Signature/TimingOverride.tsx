"use client";

import { createContext } from "react";
import type { SignatureTiming } from "./timing";

/**
 * 配下のサインの timing をまとめて上書きする（開発用の比較ページで緩急を切り替えるため）。
 * 通常のページでは使わない。値が変わると配下のサインは最初から再生し直す
 */
export const TimingOverrideContext =
  createContext<Partial<SignatureTiming> | null>(null);
