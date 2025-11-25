import Link from 'next/link';

interface Character {
    id: string;
    name: string;
    path: string;
    element: string;
    rarity: number;
    portrait: string; 
}

const HSR_API_URL = 'https://api.starrail.wiki/characters';

/**
 * Fungsi untuk melakukan fetch data karakter Honkai: Star Rail dari API eksternal.
 * Menangani error HTTP dan kesalahan parsing data.
 */
async function fetchHSRCharacters(): Promise<Character[]> {
    try {
        // Melakukan fetch data dari public API
        const response = await fetch(HSR_API_URL, { 
            next: { revalidate: 3600 } 
        });

        if (!response.ok) {
            // Jika API tidak merespons 200, lempar error dengan detail status
            throw new Error(`Gagal memuat data karakter: ${response.status} ${response.statusText}`);
        }

        const data = await response.json();
        // Asumsi data karakter berada di properti 'data' dari respons API
        // Jika struktur API berbeda, bagian ini perlu disesuaikan.
        return data.data || []; 
        
    } catch (error) {
        console.error("Error fetching HSR API:", error);
        
        // Menangani error bertipe 'unknown' dari catch block:
        let errorMessage = "Gagal mengambil data dari API eksternal.";
        if (error instanceof Error) {
            errorMessage = error.message;
        }
        
        // Melempar kembali error untuk ditangkap di ExplorePage
        throw new Error(errorMessage); 
    }
}


/**
 * Komponen halaman untuk menampilkan data karakter HSR.
 * Ini adalah Server Component karena menggunakan async/await.
 */
export default async function ExplorePage() {
    let characters: Character[] = [];
    let fetchError: string | null = null;

    try {
        characters = await fetchHSRCharacters();
    } catch (error) {
        // Menangkap error yang dilempar oleh fetchHSRCharacters
        if (error instanceof Error) {
            fetchError = error.message;
        } else {
            fetchError = "Terjadi kesalahan yang tidak diketahui saat memuat data.";
        }
    }

    return (
        <div className="container mx-auto p-4 md:p-8">
            <Link href="/" className="text-indigo-600 hover:text-indigo-800 mb-6 inline-block font-medium">
                &larr; Kembali ke Beranda
            </Link>
            <h1 className="text-4xl font-extrabold text-info mb-8 text-center">
                Jelajahi Karakter Honkai: Star Rail
            </h1>
            
            {/* Tampilkan pesan error jika fetch gagal */}
            {fetchError && (
                <div className="alert alert-danger text-center p-4 rounded-lg my-6 bg-red-100 text-red-700 border border-red-400">
                    **Error API:** {fetchError}
                </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {characters.length > 0 ? (
                    characters.map((char) => (
                        // Menggunakan utility class dari Bootstrap yang disimulasikan
                        <div key={char.id} className="card shadow-md border border-gray-200 h-full transform hover:scale-[1.02] transition duration-300">
                            <div className="card-body text-center p-4">
                                <h5 className="card-title text-xl font-bold text-green-700 mb-2">{char.name}</h5>
                                <div className="text-sm text-gray-700 space-y-1">
                                    <p>Path: **{char.path}**</p>
                                    <p>Element: **{char.element}**</p>
                                    <p>Rarity: {'⭐'.repeat(char.rarity)}</p>
                                </div>
                            </div>
                        </div>
                    ))
                ) : (
                    // Tampilkan pesan jika tidak ada data dan tidak ada error
                    !fetchError && (
                        <div className="md:col-span-4 lg:col-span-4 text-center text-gray-500 p-8 border border-dashed rounded-lg col-span-1">
                            Tidak ada data karakter yang tersedia dari API.
                        </div>
                    )
                )}
            </div>
        </div>
    );
}