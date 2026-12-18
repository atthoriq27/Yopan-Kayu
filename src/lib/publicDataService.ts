import { isSupabaseConfigured, publicSupabaseRest } from './supabaseConfig';
import { Category, Product, GalleryItem, BusinessProfile } from '../types';
import {
  INITIAL_CATEGORIES,
  HOME_INITIAL_PRODUCTS,
  INITIAL_GALLERY,
  INITIAL_BUSINESS_PROFILE
} from './homeSeed';

export const STORAGE_KEYS = {
  CATEGORIES: 'yk_categories_v1',
  PRODUCTS: 'yk_products_v1',
  GALLERY: 'yk_gallery_v1',
  PROFILE: 'yk_profile_v3',
};

export const PROFILE_UPDATED_EVENT = 'yk_profile_updated';

// Local storage helpers
export function getLocal<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw);
  } catch (e) {
    console.warn(`Error reading localStorage for ${key}:`, e);
    return fallback;
  }
}

export function setLocal<T>(key: string, value: T): boolean {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch (e: any) {
    console.error(`Error writing localStorage for ${key}:`, e);
    if (e.name === 'QuotaExceededError' || e.code === 22 || e.code === 1014) {
      alert('Penyimpanan lokal peramban penuh. Harap gunakan foto dengan ukuran lebih kecil.');
    }
    return false;
  }
}

// Ensure local seed is initialized without overwriting user changes
function ensureLocalSeed() {
  if (isSupabaseConfigured) return;
  if (!localStorage.getItem(STORAGE_KEYS.CATEGORIES)) {
    setLocal(STORAGE_KEYS.CATEGORIES, INITIAL_CATEGORIES);
  }
  if (!localStorage.getItem(STORAGE_KEYS.PRODUCTS)) {
    setLocal(STORAGE_KEYS.PRODUCTS, HOME_INITIAL_PRODUCTS);
  }
  if (!localStorage.getItem(STORAGE_KEYS.GALLERY)) {
    setLocal(STORAGE_KEYS.GALLERY, INITIAL_GALLERY);
  }
}

ensureLocalSeed();

// ---------------- PUBLIC READ: CATEGORIES ----------------
export async function getCategories(): Promise<Category[]> {
  if (isSupabaseConfigured) {
    try {
      const data = await publicSupabaseRest<Category[]>('categories?select=*&order=name.asc');
      const result = (data || []) as Category[];
      setLocal(STORAGE_KEYS.CATEGORIES, result);
      return result;
    } catch (err) {
      console.warn('Supabase getCategories failed, using local store:', err);
    }
  }
  return getLocal<Category[]>(STORAGE_KEYS.CATEGORIES, isSupabaseConfigured ? [] : INITIAL_CATEGORIES);
}

// ---------------- PUBLIC READ: PRODUCTS ----------------
export async function getProducts(options?: {
  categorySlug?: string;
  featuredOnly?: boolean;
  search?: string;
}): Promise<Product[]> {
  const { categorySlug, featuredOnly, search } = options || {};

  if (isSupabaseConfigured) {
    try {
      const params = new URLSearchParams();
      params.set('select', '*,category:categories(*),images:product_images(*)');
      params.set('order', 'created_at.desc');
      params.set('is_active', 'eq.true');
      if (featuredOnly) {
        params.set('is_featured', 'eq.true');
      }
      if (search) {
        params.set('name', `ilike.*${search}*`);
      }

      const data = await publicSupabaseRest<Product[]>(`products?${params.toString()}`);
      let result = (data || []) as Product[];
      if (!featuredOnly && !search) {
        setLocal(STORAGE_KEYS.PRODUCTS, result);
      }
      if (categorySlug && categorySlug !== 'semua') {
        result = result.filter(p => p.category?.slug === categorySlug);
      }
      return result;
    } catch (err) {
      console.warn('Supabase getProducts failed, using local store:', err);
    }
  }

  const categories = getLocal<Category[]>(STORAGE_KEYS.CATEGORIES, isSupabaseConfigured ? [] : INITIAL_CATEGORIES);
  let list = getLocal<Product[]>(STORAGE_KEYS.PRODUCTS, isSupabaseConfigured ? [] : HOME_INITIAL_PRODUCTS);

  list = list.map(prod => ({
    ...prod,
    category: categories.find(c => c.id === prod.category_id)
  }));

  list = list.filter(p => p.is_active);
  if (featuredOnly) {
    list = list.filter(p => p.is_featured);
  }
  if (categorySlug && categorySlug !== 'semua') {
    list = list.filter(p => p.category?.slug === categorySlug);
  }
  if (search) {
    const s = search.toLowerCase();
    list = list.filter(p =>
      p.name.toLowerCase().includes(s) ||
      p.description.toLowerCase().includes(s) ||
      (p.material && p.material.toLowerCase().includes(s))
    );
  }

  return list;
}

export async function getProductBySlug(slug: string): Promise<Product | null> {
  if (isSupabaseConfigured) {
    try {
      const params = new URLSearchParams();
      params.set('select', '*,category:categories(*),images:product_images(*)');
      params.set('slug', `eq.${slug}`);
      params.set('limit', '1');
      const data = await publicSupabaseRest<Product[]>(`products?${params.toString()}`);
      if (data && data.length > 0) return data[0];
    } catch (err) {
      console.warn('Supabase getProductBySlug failed, trying local:', err);
    }
  }

  const categories = getLocal<Category[]>(STORAGE_KEYS.CATEGORIES, INITIAL_CATEGORIES);
  const list = getLocal<Product[]>(STORAGE_KEYS.PRODUCTS, HOME_INITIAL_PRODUCTS);
  const found = list.find(p => p.slug === slug);
  if (!found) return null;
  return {
    ...found,
    category: categories.find(c => c.id === found.category_id)
  };
}

// ---------------- PUBLIC READ: GALLERY ----------------
export async function getGallery(categoryFilter?: string): Promise<GalleryItem[]> {
  if (isSupabaseConfigured) {
    try {
      const params = new URLSearchParams();
      params.set('select', '*');
      params.set('order', 'created_at.desc');
      if (categoryFilter && categoryFilter !== 'Semua') {
        params.set('category', `eq.${categoryFilter}`);
      }

      const data = await publicSupabaseRest<GalleryItem[]>(`gallery?${params.toString()}`);
      const result = (data || []) as GalleryItem[];
      if (result.length > 0) {
        setLocal(STORAGE_KEYS.GALLERY, result);
        return result;
      }
      return INITIAL_GALLERY;
    } catch (err) {
      console.warn('Supabase getGallery failed, using local store:', err);
    }
  }

  let list = getLocal<GalleryItem[]>(STORAGE_KEYS.GALLERY, INITIAL_GALLERY);
  if (categoryFilter && categoryFilter !== 'Semua') {
    list = list.filter(item => item.category === categoryFilter);
  }
  return list;
}

// ---------------- PUBLIC READ: BUSINESS PROFILE ----------------
const PROFILE_CACHE_TTL_MS = 60_000;
let cachedBusinessProfile: { data: BusinessProfile; expiresAt: number } | null = null;
let inflightBusinessProfile: Promise<BusinessProfile> | null = null;

export function setCachedBusinessProfile(profile: BusinessProfile) {
  cachedBusinessProfile = { data: profile, expiresAt: Date.now() + PROFILE_CACHE_TTL_MS };
}

export async function getBusinessProfile(): Promise<BusinessProfile> {
  if (cachedBusinessProfile && Date.now() < cachedBusinessProfile.expiresAt) {
    return cachedBusinessProfile.data;
  }
  if (inflightBusinessProfile) {
    return inflightBusinessProfile;
  }

  inflightBusinessProfile = (async () => {
    if (isSupabaseConfigured) {
      try {
        const rows = await publicSupabaseRest<BusinessProfile[]>('business_profile?select=*&limit=1');
        const data = rows && rows.length > 0 ? rows[0] : null;

        if (data) {
          const result: BusinessProfile = {
            ...INITIAL_BUSINESS_PROFILE,
            ...data,
            about_image_url: data.about_image_url || INITIAL_BUSINESS_PROFILE.about_image_url,
            about_badge_text: data.about_badge_text || INITIAL_BUSINESS_PROFILE.about_badge_text,
            about_title: data.about_title || INITIAL_BUSINESS_PROFILE.about_title,
            about_story: data.about_story || INITIAL_BUSINESS_PROFILE.about_story,
          };
          setLocal(STORAGE_KEYS.PROFILE, result);
          setCachedBusinessProfile(result);
          return result;
        }
      } catch (err) {
        console.warn('Supabase getBusinessProfile failed, using local store:', err);
      }
    }

    const local = getLocal<BusinessProfile>(STORAGE_KEYS.PROFILE, INITIAL_BUSINESS_PROFILE);
    const fallback: BusinessProfile = {
      ...INITIAL_BUSINESS_PROFILE,
      ...local,
      about_image_url: local.about_image_url || INITIAL_BUSINESS_PROFILE.about_image_url,
      about_badge_text: local.about_badge_text || INITIAL_BUSINESS_PROFILE.about_badge_text,
      about_title: local.about_title || INITIAL_BUSINESS_PROFILE.about_title,
      about_story: local.about_story || INITIAL_BUSINESS_PROFILE.about_story,
    };
    setCachedBusinessProfile(fallback);
    return fallback;
  })();

  try {
    return await inflightBusinessProfile;
  } finally {
    inflightBusinessProfile = null;
  }
}

// ---------------- FORMATTERS & HELPERS ----------------
export function formatRupiah(amount: number): string {
  if (!amount || isNaN(amount)) return 'Hubungi Kami';
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0
  }).format(amount);
}

export function getWhatsAppUrl(phone: string, text: string): string {
  const cleanPhone = phone.replace(/[^0-9]/g, '');
  const finalPhone = cleanPhone.startsWith('0') ? '62' + cleanPhone.slice(1) : cleanPhone;
  return `https://wa.me/${finalPhone}?text=${encodeURIComponent(text)}`;
}
