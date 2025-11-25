'use client';

import { TrackerItem } from '../app/api/tracker/types';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

interface TrackerListProps {
  items: TrackerItem[];
}

const TrackerList: React.FC<TrackerListProps> = ({ items }) => {
  const router = useRouter();

  const handleDelete = async (id: number) => {
    if (!window.confirm('Apakah Anda yakin ingin menghapus item ini? Tindakan ini tidak dapat dibatalkan.')) {
      return;
    }

    try {
      const response = await fetch(`/api/tracker/${id}`, {
        method: 'DELETE',
      });

      if (!response.ok) {
        throw new Error('Gagal menghapus item dari database.');
      }

      router.refresh(); 
      
    } catch (error) {
      alert('Terjadi kesalahan saat menghapus item. Silakan cek konsol untuk detail.');
      console.error(error);
    }
  };

  if (items.length === 0) {
    return (
      <p className="text-center alert alert-info p-4 rounded-lg mt-4">
        Belum ada item yang terdaftar. Ayo mulai menambahkan!
      </p>
    );
  }

  return (
    <div className="list-group mt-4">
      {items.map((item) => (
        <div key={item.id} className="list-group-item list-group-item-action shadow-sm mb-3 p-4 border rounded">
          
          <div className="d-flex justify-content-between align-items-start">
            
            <Link href={`/tracker/${item.id}`} className="text-decoration-none text-dark flex-grow-1 me-3">
                <h3 className="h5 mb-1 text-primary fw-bold">{item.name}</h3>
                
                <div className="d-flex align-items-center mb-2">
                    <span className={`badge me-2 ${item.type === 'LightCone' ? 'bg-warning text-dark' : 'bg-info'}`}>
                        {item.type}
                    </span>
                    <small className="text-muted">Diakuisisi: {new Date(item.acquiredAt).toLocaleDateString()}</small>
                </div>
                
                <p className="mb-0 text-sm text-secondary">
                    {item.description || 'Tidak ada catatan.'}
                </p>
            </Link>

            <div className="d-flex flex-column align-items-end">
                <Link 
                    href={`/tracker/${item.id}/edit`}
                    className="btn btn-sm btn-outline-secondary mb-2"
                >
                    Edit
                </Link>
                <button
                    onClick={() => handleDelete(item.id)}
                    className="btn btn-sm btn-outline-danger"
                >
                    Hapus
                </button>
            </div>
            
          </div>
        </div>
      ))}
    </div>
  );
};

export default TrackerList;