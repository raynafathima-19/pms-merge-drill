# booking-rules

A small rules library used by the front desk. No dependencies: Node runs it
directly.

```bash
node --version   # 20 or newer
npm test
```

## Rules

- Stays are half-open: `[check_in, check_out)`. A checkout day is free for the
  next guest.
- Loyalty discounts apply to the subtotal before tax.
- Tax is calculated per night, rounded up to the next cent, then summed.
- Totals are rounded up to the next cent.

## Layout

- `src/stay.mjs` — date ranges
- `src/pricing.mjs` — quoting
- `src/report.mjs` — money formatting
- `test/` — behaviour tests