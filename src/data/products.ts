// Synced from the Notion "Products" database (fef6e2a6-f474-461c-b1dc-c1502d2bdf9b) instead
// of the previous manually curated list. Only Launched / MVP Ready / Building products are
// shown; anything else in that DB is dropped below.
import { notionHeaders, queryNotionDatabaseAll, type NotionPageResult } from '../lib/notion';
import { isPublicStatus, type ProductStatus } from '../lib/product-display';

export interface Product {
  name: string;
  status: ProductStatus;
  description: string;
  url: string | null;
}

function mapProduct(page: NotionPageResult): Product {
  const props = page.properties;
  return {
    name: props.Name?.title?.[0]?.plain_text ?? 'Untitled',
    status: props.Status?.select?.name ?? 'Building',
    description: props.Description?.rich_text?.[0]?.plain_text ?? '',
    url: props.URL?.url ?? null,
  };
}

/** Products, ordered by the Order property ascending. Returns [] only when Notion isn't
 *  configured (no NOTION_TOKEN / NOTION_PRODUCTS_DATABASE_ID); a configured fetch that fails
 *  throws so the build fails instead of publishing an empty list (same principle as
 *  getPublishedPosts in lib/notion.ts). */
export async function getProducts(): Promise<Product[]> {
  const headers = notionHeaders();
  const databaseId = import.meta.env.NOTION_PRODUCTS_DATABASE_ID;
  if (!headers || !databaseId) return [];

  const results = await queryNotionDatabaseAll(databaseId, headers, {
    sorts: [{ property: 'Order', direction: 'ascending' }],
  });
  return results.map(mapProduct).filter((p) => isPublicStatus(p.status));
}
