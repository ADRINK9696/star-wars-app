export function filterItems(items, query) {
  const term = query.trim().toLowerCase();
  if (!term) {
    return items;
  }

  return items.filter((item) =>
    [item.title, item.detail, item.meta].some((value) =>
      String(value ?? '').toLowerCase().includes(term)
    )
  );
}
