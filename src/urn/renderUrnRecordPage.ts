import { urnInk } from '../theme/urnInk';
import { drynessInWords, type UrnCareRow, type UrnPlant } from './urnKinds';

function escapeUrnPage(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

export function renderUrnRecordPage(input: {
  plants: readonly UrnPlant[];
  rows: readonly UrnCareRow[];
}): string {
  const plantLines = input.plants
    .map((plant) => {
      const dry = drynessInWords(plant.dryness);
      return `<li><span>${escapeUrnPage(plant.plantName)}</span><em>${escapeUrnPage(dry)}</em></li>`;
    })
    .join('');

  const rowLines =
    input.rows.length === 0
      ? '<p class="empty">No watering or leaving recorded yet.</p>'
      : `<ul>${input.rows
          .slice(0, 24)
          .map((row) => {
            const dry = drynessInWords(row.dryness);
            return `<li><span>${escapeUrnPage(row.plantName)}</span><em>${escapeUrnPage(dry)}</em></li>`;
          })
          .join('')}</ul>`;

  return `<!DOCTYPE html>
<html>
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<style>
  body { margin: 0; padding: 24px 20px 48px; background: ${urnInk.field}; color: ${urnInk.mark}; font-family: sans-serif; }
  h1 { font-size: 28px; margin: 0 0 8px; }
  .lead { color: ${urnInk.bronze}; font-size: 16px; line-height: 1.4; margin: 0 0 6px; }
  h2 { font-size: 13px; letter-spacing: 0.4px; text-transform: uppercase; color: ${urnInk.bronze}; margin: 22px 0 0; }
  ul { list-style: none; padding: 0; margin: 0; }
  li { padding: 10px 0; border-top: 1px solid rgba(176,141,87,0.4); font-size: 17px; }
  em { font-style: normal; display: block; margin-top: 2px; color: ${urnInk.bronze}; font-size: 13px; }
  .empty { color: ${urnInk.bronze}; }
</style>
</head>
<body>
  <h1>Plant record</h1>
  <p class="lead">Three plants. Water one and the soil goes dark. Leave one and it stays pale.</p>
  <h2>Each plant</h2>
  <ul>${plantLines}</ul>
  <h2>Care</h2>
  ${rowLines}
</body>
</html>`;
}
