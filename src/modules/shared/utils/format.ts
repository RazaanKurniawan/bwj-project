/**
 * Shared display formatters.
 *
 * Every view used to carry its own copy of `formatRupiah` / `formatDate`,
 * which drifted apart (some used `toLocaleString()` with the machine
 * locale, some used `id-ID`). Keeping them here guarantees the same
 * output on every screen and in tests.
 */

const currencyFormatter = new Intl.NumberFormat("id-ID", {
  style: "currency",
  currency: "IDR",
  maximumFractionDigits: 0,
});

const dateTimeFormatter = new Intl.DateTimeFormat("id-ID", {
  dateStyle: "medium",
  timeStyle: "short",
});

const dateFormatter = new Intl.DateTimeFormat("id-ID", {
  dateStyle: "medium",
});

/** `90000` → `Rp 90.000` */
export const formatRupiah = (value: number): string => {
  if (!Number.isFinite(value)) {
    return "-";
  }
  return currencyFormatter.format(value);
};

/** `"2026-06-08T10:30:00Z"` → `8 Jun 2026, 17.30`; nullish → `"-"` */
export const formatDateTime = (value: string | null | undefined): string => {
  if (!value) {
    return "-";
  }
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? "-" : dateTimeFormatter.format(date);
};

/** `"2026-06-08T10:30:00Z"` → `8 Jun 2026`; nullish → `"-"` */
export const formatDateOnly = (value: string | null | undefined): string => {
  if (!value) {
    return "-";
  }
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? "-" : dateFormatter.format(date);
};
