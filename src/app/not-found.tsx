import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="container mx-auto p-4 md:p-8">
      <div className="row justify-content-center text-center">
        <div className="col-lg-7">
          <div className="card shadow-xl p-5 bg-dark text-white border-0 mt-5">
            <h1 className="display-1 fw-bold text-danger">404</h1>
            <h2 className="mb-4 text-warning">Lokasi Hilang dari Peta Bintang!</h2>
            <p className="lead mb-4">
              Wahai Trailblazer, rute menuju halaman ini tidak ditemukan di navigasi Astral Express.
            </p>
            <hr className="my-4 border-light opacity-25" />
            <Link 
              href="/" 
              className="btn btn-outline-light btn-lg"
            >
              &larr; Kembali ke Stasiun Utama (Beranda)
            </Link>
          </div>
          
        </div>
      </div>
    </div>
  );
}