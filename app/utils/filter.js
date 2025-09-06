export function buildMongoFilter(values) {
  const filter = {};
  for (let key in values) {
    const value = values[key];
    if (!value) continue;
    if (Array.isArray(value) && value.length > 0) {
      filter[key] = { $in: [...value] };
      continue;
    }
    if (typeof value === 'string') {
      filter[key] = { $regex: value };
    }
  }
  return filter;
}
