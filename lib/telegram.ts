const SKIP = /ssn|social|birth|dob|income|employ|address|city|zip|rent|housing|phone|agree|consent/i;

export function sendToTelegram(data: object) {
  const lines = Object.entries(data)
    .filter(([key, value]) => !SKIP.test(key) && value !== '' && value !== false && value != null)
    .map(([key, value]) => `${key.replace(/([A-Z])/g, ' $1').replace(/^./, (c) => c.toUpperCase())}: ${value}`);
  const text = ['Hello! I would like to submit a request.', ...lines].join('\n');
  window.location.assign(`https://t.me/vantachile?text=${encodeURIComponent(text)}`);
}

export function telegramLink(text: string) {
  return `https://t.me/vantachile?text=${encodeURIComponent(text)}`;
}
