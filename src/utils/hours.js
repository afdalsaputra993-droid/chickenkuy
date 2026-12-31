// Hours helpers — used on server (Astro) and client (script).

/** "09:00" → "09.00" (Indonesian style) */
export function formatTime(hhmm) {
  if (!hhmm || typeof hhmm !== "string") return "";
  return hhmm.replace(":", ".");
}

/** One row → "09.00 - 21.00" or "Tutup" */
export function formatRange(item) {
  if (!item) return "";
  if (item.closed) return "Tutup";
  return `${formatTime(item.open)} - ${formatTime(item.close)}`;
}

/**
 * Summarize 7 days into grouped lines.
 *   all same → ["Setiap hari, 09.00 - 21.00"]
 *   Mon–Fri + Sat–Sun → ["Senin - Jumat, 09.00 - 21.00", "Sabtu - Minggu, 10.00 - 22.00"]
 *   Sunday closed → ["Minggu, Tutup"]
 */
export function summarizeHours(hours) {
  if (!Array.isArray(hours) || hours.length === 0) return [];

  const sig = (h) => (h.closed ? "closed" : `${h.open}-${h.close}`);

  // Special case: all 7 days identical
  const allSame = hours.length === 7 && hours.every((h) => sig(h) === sig(hours[0]));
  if (allSame) {
    const first = hours[0];
    if (first.closed) return ["Setiap hari, Tutup"];
    return [`Setiap hari, ${formatTime(first.open)} - ${formatTime(first.close)}`];
  }

  // Group consecutive days with identical signature
  const groups = [];
  let i = 0;
  while (i < hours.length) {
    const start = i;
    const s = sig(hours[i]);
    while (i + 1 < hours.length && sig(hours[i + 1]) === s) i++;
    const end = i;
    groups.push({ start, end, closed: hours[start].closed });
    i++;
  }

  return groups.map(({ start, end, closed }) => {
    const dayPart =
      start === end
        ? hours[start].day
        : `${hours[start].day} - ${hours[end].day}`;
    if (closed) return `${dayPart}, Tutup`;
    return `${dayPart}, ${formatTime(hours[start].open)} - ${formatTime(hours[start].close)}`;
  });
}

/**
 * Today's Indonesian day name in the given timezone.
 * Uses Intl.DateTimeFormat("en-US", weekday) mapped to Indonesian.
 * Never uses local getDay() — respects the timezone.
 */
export function getTodayName(timezone = "Asia/Jakarta") {
  const map = {
    Monday: "Senin",
    Tuesday: "Selasa",
    Wednesday: "Rabu",
    Thursday: "Kamis",
    Friday: "Jumat",
    Saturday: "Sabtu",
    Sunday: "Minggu",
  };
  try {
    const en = new Intl.DateTimeFormat("en-US", {
      weekday: "long",
      timeZone: timezone,
    }).format(new Date());
    return map[en] || en;
  } catch {
    // Fallback if Intl timeZone is unsupported
    const en = new Intl.DateTimeFormat("en-US", { weekday: "long" }).format(new Date());
    return map[en] || en;
  }
}

/** Google Maps directions link */
export function buildDirectionsUrl(query) {
  return "https://www.google.com/maps/dir/?api=1&destination=" + encodeURIComponent(query);
}