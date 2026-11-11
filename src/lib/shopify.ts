export const SHOPIFY_STORE_DOMAIN = "afrprint.myshopify.com";
export const SHOPIFY_PUBLIC_TOKEN = "56188d3fdd5d0e537ba7bfd5adfee418";
export const SHOPIFY_API_VERSION = "2024-01";

export async function shopifyFetch({ query, variables }: { query: string; variables?: any }) {
  if (!SHOPIFY_STORE_DOMAIN) {
    console.warn("Shopify Store Domain is not set. Please update it in src/lib/shopify.ts");
    return { data: null, error: "Store domain missing" };
  }

  const endpoint = `https://${SHOPIFY_STORE_DOMAIN}/api/${SHOPIFY_API_VERSION}/graphql.json`;

  try {
    const response = await fetch(endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-Shopify-Storefront-Access-Token": SHOPIFY_PUBLIC_TOKEN,
      },
      body: JSON.stringify({ query, variables }),
    });

    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Error fetching from Shopify:", error);
    throw error;
  }
}

// Example query to get products
export const GET_PRODUCTS_QUERY = `
  query getProducts($first: Int!) {
    products(first: $first) {
      edges {
        node {
          id
          title
          handle
          description
          images(first: 1) {
            edges {
              node {
                url
                altText
              }
            }
          }
          variants(first: 10) {
            edges {
              node {
                id
                title
                price {
                  amount
                  currencyCode
                }
                selectedOptions {
                  name
                  value
                }
              }
            }
          }
        }
      }
    }
  }
`;
