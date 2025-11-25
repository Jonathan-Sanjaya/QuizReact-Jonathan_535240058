import { TrackerItem } from '../../api/tracker/types';
import Link from 'next/link';
import { notFound } from 'next/navigation';

interface DetailPageProps {
  params: { id: string; };
}

async function getItem(id: string) {
  const apiUrl = process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000';
  const res = await fetch(`${apiUrl}/api/tracker/${id}`, { cache: 'no-store', });

  if (res.status === 404) { notFound(); }
  if (!res.ok) { throw new Error('Failed to fetch item details'); }

  return res.json() as Promise<TrackerItem>;
}

export default async function DetailPage({ params }: DetailPageProps) {
  const item = await getItem(params.id);

  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-lg-8 col-md-10">
          <Link href="/" className="btn btn-outline-secondary mb-4">&larr; Kembali ke Daftar</Link>
          
          <div className="card shadow-lg p-4">
            <h1 className="display-5 fw-bold text-primary mb-3">{item.name}</h1>
            
            <div className="d-flex flex-wrap align-items-center mb-4">
              <span className={`badge me-3 p-2 fs-6 ${item.type === 'LightCone' ? 'bg-warning text-dark' : 'bg-info'}`}>
                {item.type}
              </span>
              <small className="text-muted">Diakuisisi pada: {new Date(item.acquiredAt).toLocaleDateString('id-ID', {
                year: 'numeric', month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit'
              })}</small>
            </div>

            <h2 className="h4 border-top pt-3 mt-3">Deskripsi / Catatan</h2>
            <p className="lead text-secondary">
              {item.description || "Tidak ada deskripsi rinci untuk item ini."}
            </p>

            <div className="mt-4 border-top pt-3">
            <Link 
                href={`/tracker/${item.id}/edit`}
                className="btn btn-success"
              >
                Edit Item
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}