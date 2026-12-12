# Anniversary redesign

The core design is implemented. Use this checklist for review before deployment.

## 1. Make the date meaningful every day

- Replace the expired countdown with “Married since June 1, 2026” and elapsed calendar days. Show the next anniversary date beneath it.
- Use Cairo calendar dates. Refresh at local midnight and when a suspended tab returns. Keep the wedding date readable without JavaScript.
- Test June 1, 2026 (zero days), May 31, 2027 (364 days), June 1, 2027 (first anniversary), June 2 (next anniversary in 2028) and June 1, 2028 (731 days). Check a visitor outside Egypt.
- On June 1, show “Happy Anniversary” and the completed years together. Keep this message all day.

## 2. Rework the invitation

- Start with the current dark floral image, ivory Pinyon Script names and a fine gold divider. Let the names and day count fill the first mobile screen.
- Keep the original artwork for social sharing only. Omit the photo toggle and venue details.
- If approved photos and captions are available, add three moments in chronological order. Omit this section otherwise.
- Use a short fade on entry. Keep content visible with reduced motion and without JavaScript. Avoid announcing timer updates to screen readers.

## 3. Prepare for launch

- Update page metadata, app name, install prompt and README. Include the floral WebP in offline caching.
- Check the production preview at 320px, 390px and desktop widths, at 200% zoom and with keyboard navigation. Verify contrast over the flowers.
- Test a fresh install, an existing installation updating from the invitation, and an offline reload. Confirm the shared preview uses anniversary wording.
