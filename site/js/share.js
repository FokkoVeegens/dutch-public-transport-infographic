import { availableYears, filterYear, kpis } from './analytics.js?v=train-on-account-1';
import { formatNumber, translate } from './i18n.js?v=language-switch-1';

const SITE_URL = 'https://fokkoveegens.github.io/dutch-public-transport-infographic/';

export function createShareImage(trips, year, language = 'en') {
  const t = (key, values) => translate(language, key, values);
  const number = (n) => formatNumber(language, n);
  const selected = filterYear(trips, year);
  const stats = kpis(selected);
  const period = year === 'all' ? t('shareAllYears', { years: availableYears(selected).reverse().join(', ') }) : String(year);
  const canvas = document.createElement('canvas');
  canvas.width = 1200;
  canvas.height = 630;
  const ctx = canvas.getContext('2d');
  if (!ctx) {
    const error = new Error(t('summaryCanvasError'));
    error.code = 'summaryCanvasError';
    throw error;
  }

  ctx.fillStyle = '#003082';
  ctx.fillRect(0, 0, 1200, 630);
  ctx.fillStyle = '#ffc917';
  ctx.fillRect(0, 0, 1200, 16);
  ctx.font = 'bold 42px system-ui, sans-serif';
  ctx.fillText(t('title'), 60, 94, 1080);
  ctx.fillStyle = '#ffffff';
  ctx.font = '32px system-ui, sans-serif';
  ctx.fillText(period, 60, 152, 1080);

  ctx.font = 'bold 76px system-ui, sans-serif';
  ctx.fillText(`${number(stats.totalKm)} km`, 60, 296, 630);
  ctx.fillText(number(stats.trips), 760, 296, 380);
  ctx.font = '28px system-ui, sans-serif';
  ctx.fillText(t('totalDistance'), 60, 344);
  ctx.fillText(t('trips'), 760, 344);

  ctx.font = '24px system-ui, sans-serif';
  if (stats.unknownTrips > 0) {
    ctx.fillText(t('noDistance', { count: stats.unknownTrips }), 60, 420, 1080);
  }
  ctx.fillStyle = '#ffc917';
  ctx.fillText(SITE_URL, 60, 566, 1080);

  const data = atob(canvas.toDataURL('image/png').split(',')[1]);
  const bytes = Uint8Array.from(data, (char) => char.charCodeAt(0));
  return new File([bytes], `my-public-transport-${year === 'all' ? 'all-years' : year}.png`, { type: 'image/png' });
}
