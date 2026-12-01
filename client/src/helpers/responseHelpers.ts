import type { typeResponseBad, typeResponseGood } from "../api/types";

export const getSuccessReq = <T>(data: T): typeResponseGood<T> => ({ ok: true, data });

export const getErrorReq = (error: unknown): typeResponseBad => ({
  ok: false,
  e: error instanceof Error ? error.message : String(error),
});
