import api from './api';

/**
 * Fetch top headlines via server-side proxy to avoid CORS
 */
export async function getTopHeadlines() {
  const { data } = await api.get('/api/news');
  return data.articles || [];
}
