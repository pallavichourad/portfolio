import { NextResponse } from 'next/server';

const USER = 'pallavichourad';

export async function GET() {
  try {
    const headers: HeadersInit = { 'User-Agent': 'portfolio-site' };
    if (process.env.GITHUB_TOKEN) {
      headers['Authorization'] = `token ${process.env.GITHUB_TOKEN}`;
    }

    const [userRes, reposRes] = await Promise.all([
      fetch(`https://api.github.com/users/${USER}`, { headers, next: { revalidate: 3600 } }),
      fetch(`https://api.github.com/users/${USER}/repos?per_page=100&sort=updated`, { headers, next: { revalidate: 3600 } }),
    ]);

    if (!userRes.ok) {
      return NextResponse.json({ repos: 0, followers: 0, stars: 0, error: true });
    }

    const user = await userRes.json();
    const repos = reposRes.ok ? await reposRes.json() : [];
    const totalStars = Array.isArray(repos)
      ? repos.reduce((sum: number, r: { stargazers_count?: number }) => sum + (r.stargazers_count ?? 0), 0)
      : 0;

    return NextResponse.json({
      repos: user.public_repos ?? 0,
      followers: user.followers ?? 0,
      stars: totalStars,
      avatar: user.avatar_url ?? '',
    });
  } catch {
    return NextResponse.json({ repos: 0, followers: 0, stars: 0, error: true });
  }
}
