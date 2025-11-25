import TrackerForm from '../../../../components/TrackerForm';
import { TrackerItem } from '../../../api/tracker/types';
import { notFound } from 'next/navigation';

interface EditPageProps {
  params: {
    id: string; 
  };
}

async function getItem(id: string) {
  const apiUrl = process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000';
  const res = await fetch(`${apiUrl}/api/tracker/${id}`, { cache: 'no-store' });

  if (res.status === 404) { notFound(); }
  if (!res.ok) { throw new Error('Failed to fetch item details for editing'); }

  return res.json() as Promise<TrackerItem>;
}

export default async function EditItemPage({ params }: EditPageProps) {
  const { id } = params;

  if (!id) {
    notFound(); 
  }

  const item = await getItem(id);

  return (
    <div className="container mt-5">
        <div className="row justify-content-center">
            <div className="col-lg-6 col-md-8">
                <TrackerForm initialItem={item} />
            </div>
        </div>
    </div>
  );
}