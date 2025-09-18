// browser.ts
import { setupWorker } from "msw/browser"; // ← v2ではここも変わる
import { handlers } from "./handlers";

export const worker = setupWorker(...handlers);
