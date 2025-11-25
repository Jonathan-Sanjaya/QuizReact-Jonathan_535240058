'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { TrackerItem } from '../app/api/tracker/types'; 
import Link from 'next/link';

interface TrackerFormProps {
  initialItem?: TrackerItem;
}

const TrackerForm: React.FC<TrackerFormProps> = ({ initialItem }) => {
  const [name, setName] = useState(initialItem?.name || '');
  const [type, setType] = useState(initialItem?.type || 'Gadget');
  const [description, setDescription] = useState(initialItem?.description || '');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const router = useRouter();
  const isEditMode = !!initialItem;

  useEffect(() => {
    if (initialItem) {
      setName(initialItem.name);
      setType(initialItem.type);
      setDescription(initialItem.description || '');
    }
  }, [initialItem]);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => { 
    e.preventDefault();
    setIsLoading(true);
    setError(null);

    const method = isEditMode ? 'PUT' : 'POST';
    const url = isEditMode ? `/api/tracker/${initialItem.id}` : '/api/tracker';

    const newItemData = { name, type, description };

    try {
      const response = await fetch(url, {
        method: method,
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(newItemData),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || `Gagal ${isEditMode ? 'memperbarui' : 'membuat'} item.`);
      }

      if (isEditMode) {
        router.push(`/tracker/${initialItem.id}`);
      } else {
        router.push('/');
      }
      router.refresh(); 

    } catch (err) {
      let errorMessage = 'Terjadi kesalahan yang tidak terduga.';
      if (err instanceof Error) {
        errorMessage = err.message;
      }
      setError(errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    // Menggunakan Card dan Shadow
    <div className="card shadow-sm border-0"> 
      <div className="card-header bg-primary text-white p-3">
        <h2 className="h5 mb-0 text-center">{isEditMode ? 'Edit Item Koleksi' : 'Tambah Item Koleksi Baru'}</h2>
      </div>
      <div className="card-body p-4">
        
        {error && (
          <div className="alert alert-danger">{error}</div>
        )}

        <form onSubmit={handleSubmit}>
          
          {/* Input Nama */}
          <div className="mb-3">
            <label htmlFor="name" className="form-label fw-bold">Nama Item</label>
            <input
              id="name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              className="form-control" 
              placeholder="e.g., Light Cone atau Karakter"
            />
          </div>

          {/* Input Tipe */}
          <div className="mb-3">
            <label htmlFor="type" className="form-label fw-bold">Tipe</label>
            <select
              id="type"
              value={type}
              onChange={(e) => setType(e.target.value)}
              required
              className="form-select" 
            >
              <option value="Character">Character</option>
              <option value="LightCone">Light Cone</option>
              {/* Ganti dengan opsi yang relevan dengan topik HSR jika Anda ingin spesifik */}
            </select>
          </div>

          {/* Input Deskripsi */}
          <div className="mb-4">
            <label htmlFor="description" className="form-label fw-bold">Catatan/Deskripsi (Opsional)</label>
            <textarea
              id="description"
              value={description || ''}
              onChange={(e) => setDescription(e.target.value)}
              rows={3}
              className="form-control" 
              placeholder="Catatan pribadi mengenai item ini..."
            />
          </div>

          <div className="d-flex justify-content-end">
            {/* Tombol Batal */}
            <Link 
              href={isEditMode ? `/tracker/${initialItem!.id}` : '/'} 
              className="btn btn-outline-secondary me-2" // margin kanan
            >
              Batal
            </Link>
            
            {/* Tombol Submit */}
            <button
              type="submit"
              disabled={isLoading || !name}
              className={`btn ${isEditMode ? 'btn-success' : 'btn-primary'}`}
            >
              {isLoading ? 'Memproses...' : isEditMode ? 'Simpan' : 'Buat Item'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default TrackerForm;