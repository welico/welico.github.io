// Synthetic Notion data; never reaches the real API.
globalThis.fetch = async (url) => {
  if (String(url) !== 'https://api.notion.com/v1/databases/fixture-products/query') {
    throw new Error(`Unexpected fetch in fixture build: ${url}`);
  }
  return Response.json({ results: [{ id: 'fixture', properties: {
    Name: { title: [{ plain_text: 'Fixture product' }] },
    Status: { select: { name: 'Launched' } },
    Description: { rich_text: [{ plain_text: 'English fixture description.' }] },
    URL: { url: null },
  } }], has_more: false });
};
