import { NextResponse } from 'next/server';

/**
 * Server-side proxy for World News API to avoid CORS restrictions
 * GET /api/news
 */
export async function GET() {
  const apiKey = process.env.NEXT_PUBLIC_NEWS_API_KEY;

  if (!apiKey) {
    return NextResponse.json(
      {
        articles: [],
        error: 'NEWS_API_KEY not configured',
      },
      { status: 500 }
    );
  }

  try {
    const response = await fetch(
      `https://api.worldnewsapi.com/search-news?language=en&number=20&api-key=${apiKey}`,
      {
        next: { revalidate: 900 }, // Cache for 15 minutes
      }
    );

    if (!response.ok) {
      throw new Error(`World News API responded with status ${response.status}`);
    }

    const data = await response.json();

    // Transform World News API response to our format
    const articles = (data.news || [])
      .filter((a) => a.title)
      .map((article) => ({
        title: article.title,
        description: article.text ? article.text.substring(0, 300) : '',
        url: article.url,
        image: article.image || null,
        publishedAt: article.publish_date || new Date().toISOString(),
        source: article.source_country ? article.source_country.toUpperCase() : 'World',
        author: article.authors?.join(', ') || 'Unknown',
      }));

    return NextResponse.json({ articles });
  } catch (error) {
    console.error('[News API Error]', error.message);
    return NextResponse.json(
      {
        articles: [],
        error: error.message,
      },
      { status: 500 }
    );
  }
}
