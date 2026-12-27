import { BASE_URL, ENDPOINTS } from './endpoints';

async function serverFetch(path, { revalidate = 60 } = {}) {
  try {
    const res = await fetch(`${BASE_URL}${path}`, {
      next: { revalidate },
    });
    if (!res.ok) return null;
    return await res.json();
  } catch (err) {
    console.error(`Server fetch failed for ${path}:`, err);
    return null;
  }
}

export async function getProductsServer(query = '') {
  const qs = query ? `?${query}` : '';
  return await serverFetch(`${ENDPOINTS.PRODUCTS}${qs}`, { revalidate: 60 });
}

export async function getProductByIdServer(id) {
  const data = await serverFetch(ENDPOINTS.PRODUCT_BY_ID(id), { revalidate: 60 });
  return data?.data || null;
}

export async function getCategoriesServer() {
  const data = await serverFetch(ENDPOINTS.CATEGORIES, { revalidate: 120 });
  return data?.data || [];
}

export async function getCategoryByIdServer(id) {
  const data = await serverFetch(ENDPOINTS.CATEGORY_BY_ID(id), { revalidate: 120 });
  return data?.data || null;
}

export async function getSubCategoriesOfCategoryServer(catId) {
  const data = await serverFetch(ENDPOINTS.SUBCATEGORIES_OF_CATEGORY(catId), { revalidate: 120 });
  return data?.data || [];
}

export async function getSubCategoriesServer() {
  const data = await serverFetch(`${ENDPOINTS.SUBCATEGORIES}?limit=100`, { revalidate: 120 });
  return data?.data || [];
}

export async function getBrandsServer() {
  const data = await serverFetch(`${ENDPOINTS.BRANDS}?limit=60`, { revalidate: 120 });
  return data?.data || [];
}

export async function getBrandByIdServer(id) {
  const data = await serverFetch(ENDPOINTS.BRAND_BY_ID(id), { revalidate: 120 });
  return data?.data || null;
}

export async function getRecentReviewsServer(limit = 6) {
  const data = await serverFetch(`${ENDPOINTS.REVIEWS}?limit=${limit}&sort=-createdAt`, { revalidate: 60 });
  return data?.data || [];
}

export async function getProductReviewsServer(productId) {
  const data = await serverFetch(ENDPOINTS.PRODUCT_REVIEWS(productId), { revalidate: 0 });
  return data?.data || [];
}
