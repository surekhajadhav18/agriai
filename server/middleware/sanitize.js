function cleanValue(value) {
  if (typeof value === 'string') {
    return value
      .replace(/<script[\s\S]*?>[\s\S]*?<\/script>/gi, '')
      .replace(/[<>]/g, '')
      .trim();
  }
  if (Array.isArray(value)) return value.map(cleanValue);
  if (value && typeof value === 'object') {
    return Object.entries(value).reduce((acc, [key, nested]) => {
      const safeKey = key.replace(/\$/g, '').replace(/\./g, '');
      acc[safeKey] = cleanValue(nested);
      return acc;
    }, {});
  }
  return value;
}

export function sanitizeRequest(req, res, next) {
  if (req.body) req.body = cleanValue(req.body);
  if (req.query) req.query = cleanValue(req.query);
  if (req.params) req.params = cleanValue(req.params);
  next();
}
