/**
 * Smartprep Academy — High-Concurrency Google Apps Script API Client
 * Uses text/plain;charset=utf-8 to avoid browser CORS preflight blocks on GitHub Pages.
 */

export const GAS_WEB_APP_URL =
  import.meta.env.VITE_GAS_WEB_APP_URL ||
  "https://script.google.com/macros/s/AKfycbwFy-k97JJ2TeTys3Vafbwtdvq5kPEdXEczYP-irRy_6EA41RQO2q2IpuZqCcdMWe-s9w/exec";

export async function postToBackend<T = any>(
  payload: Record<string, any>,
  maxRetries = 3
): Promise<T> {
  // Micro-stagger on test submission to smooth 100+ simultaneous student clicks
  if (payload.action === "submitTest") {
    await new Promise((r) => setTimeout(r, Math.random() * 2000));
  }

  for (let attempt = 0; attempt <= maxRetries; attempt++) {
    try {
      const response = await fetch(GAS_WEB_APP_URL, {
        method: "POST",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify(payload),
      });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      return (await response.json()) as T;
    } catch (error) {
      if (attempt === maxRetries) throw error;
      const delayMs = Math.pow(2, attempt) * 1000 + Math.random() * 500;
      await new Promise((r) => setTimeout(r, delayMs));
    }
  }
  throw new Error("Network request failed");
}

export async function fetchTestPaper(testId: string): Promise<any> {
  const url = `${GAS_WEB_APP_URL}?action=getTestPaper&testId=${encodeURIComponent(testId)}`;
  const res = await fetch(url);
  if (!res.ok) throw new Error(`Failed to fetch test paper: ${res.status}`);
  return res.json();
}