import TrackerList from '../components/TrackerList';
import { TrackerItem } from './api/tracker/types';
import Link from 'next/link';
import { notFound } from 'next/navigation';

async function getItems(): Promise<TrackerItem[]> {
  const apiUrl = process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000';

  try {
    const res = await fetch(`${apiUrl}/api/tracker`, {
      cache: 'no-store',
    });

    if (!res.ok) {
        if (res.status === 404) {
            notFound();
        }
        throw new Error(`Failed to fetch items: ${res.status}`);
    }

    return res.json() as Promise<TrackerItem[]>;
  } catch (error) {
      console.error("Error fetching items:", error);
      return [];
  }
}

export default async function HomePage() {
  const items = await getItems();

  return (
    <main className="container mx-auto p-4 md:p-8">
      <div className="text-center mb-5 border-bottom pb-4"> 
        <h1 className="text-4xl font-extrabold text-gray-800 mb-4">
          HSR Tracker Dashboard
        </h1>
        
        <Link 
            href="/tracker/new" 
            className="btn btn-primary btn-lg me-3 shadow-sm"
        >
          + Tambah Item Baru
        </Link>
        <Link 
            href="/explore" 
            className="btn btn-outline-info btn-lg shadow-sm"
        >
          Jelajahi External API
        </Link>
      </div>

      <TrackerList items={items} />
    </main>
  );
}