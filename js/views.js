// js/views.js
export const HomeView = () => `
  <section class="hero">
      <div class="container">
          <span class="hero-badge">Jasa Service Laptop #1</span>
          <h1>Solusi Tuntas untuk Kerusakan Laptop Anda</h1>
          <p>Layanan reparasi profesional, cepat, dan bergaransi. Ditangani langsung oleh pakar teknisi berpengalaman untuk performa maksimal.</p>
          <div class="hero-actions">
              <a href="/kontak" class="btn btn-primary" data-link>Konsultasi Sekarang</a>
              <a href="/layanan" class="btn btn-outline" data-link>Lihat Layanan</a>
          </div>
          <div class="brand-marquee" style="margin-top: 3rem;" aria-label="Merek laptop yang kami tangani">
              <div class="brand-track">
                  <span class="brand-item"><img src="https://cdn.simpleicons.org/apple/64748b" alt="Apple logo" loading="lazy"><span>Apple</span></span>
                  <span class="brand-item"><img src="https://cdn.simpleicons.org/asus/64748b" alt="Asus logo" loading="lazy"><span>Asus</span></span>
                  <span class="brand-item"><img src="https://cdn.simpleicons.org/lenovo/64748b" alt="Lenovo logo" loading="lazy"><span>Lenovo</span></span>
                  <span class="brand-item"><img src="https://cdn.simpleicons.org/hp/64748b" alt="HP logo" loading="lazy"><span>HP</span></span>
                  <span class="brand-item"><img src="https://cdn.simpleicons.org/dell/64748b" alt="Dell logo" loading="lazy"><span>Dell</span></span>
                  <span class="brand-item"><img src="https://cdn.simpleicons.org/acer/64748b" alt="Acer logo" loading="lazy"><span>Acer</span></span>
                  <span class="brand-item"><img src="https://cdn.simpleicons.org/msi/64748b" alt="MSI logo" loading="lazy"><span>MSI</span></span>
                  <span class="brand-item"><img src="https://cdn.simpleicons.org/apple/64748b" alt="Apple logo" loading="lazy"><span>Apple</span></span>
                  <span class="brand-item"><img src="https://cdn.simpleicons.org/asus/64748b" alt="Asus logo" loading="lazy"><span>Asus</span></span>
                  <span class="brand-item"><img src="https://cdn.simpleicons.org/lenovo/64748b" alt="Lenovo logo" loading="lazy"><span>Lenovo</span></span>
                  <span class="brand-item"><img src="https://cdn.simpleicons.org/hp/64748b" alt="HP logo" loading="lazy"><span>HP</span></span>
                  <span class="brand-item"><img src="https://cdn.simpleicons.org/dell/64748b" alt="Dell logo" loading="lazy"><span>Dell</span></span>
                  <span class="brand-item"><img src="https://cdn.simpleicons.org/acer/64748b" alt="Acer logo" loading="lazy"><span>Acer</span></span>
                  <span class="brand-item"><img src="https://cdn.simpleicons.org/msi/64748b" alt="MSI logo" loading="lazy"><span>MSI</span></span>
              </div>
          </div>
      </div>
  </section>

  <section class="section section-light">
      <div class="container text-center">
          <h2 class="section-title">Kenapa Memilih Kami?</h2>
          <p class="section-subtitle">Kami mengutamakan kualitas, kejujuran, dan kecepatan. Kepuasan Anda adalah prioritas utama layanan kami.</p>
          
          <div class="features-grid" style="margin-top: 4rem;">
              <div class="feature-card">
                  <div class="feature-icon">
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path></svg>
                  </div>
                  <h3>Teknisi Profesional</h3>
                  <p>Ditangani oleh tim teknisi bersertifikat dan berpengalaman lebih dari 5 tahun di bidang reparasi komputer dan mainboard.</p>
              </div>
              <div class="feature-card">
                  <div class="feature-icon">
                       <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path></svg>
                  </div>
                  <h3>Biaya Transparan</h3>
                  <p>Tidak ada biaya tersembunyi. Anda akan mendapat estimasi biaya dan persetujuan sebelum pengerjaan dilakukan.</p>
              </div>
              <div class="feature-card">
                  <div class="feature-icon">
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>
                  </div>
                  <h3>Pengerjaan Cepat</h3>
                  <p>Kami tahu waktu Anda berharga. Sebagian besar masalah ringan hingga menengah diselesaikan dalam waktu kurang dari 24 jam.</p>
              </div>
              <div class="feature-card">
                  <div class="feature-icon">
                       <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>
                  </div>
                  <h3>Garansi Layanan</h3>
                  <p>Kami menjamin kualitas kerja dan suku cadang asli dengan garansi pengembalian dana atau perbaikan ulang tanpa biaya.</p>
              </div>
          </div>
      </div>
  </section>

  <section class="section">
      <div class="container">
          <h2 class="section-title text-center">Bagaimana Cara Kerjanya?</h2>
          <p class="section-subtitle text-center" style="margin-bottom: 5rem;">Proses mudah dan efisien untuk mengembalikan laptop Anda seperti baru.</p>
          
          <div class="steps-container">
              <div class="step">
                  <div class="step-icon">1</div>
                  <h4>Hubungi Kami</h4>
                  <p>Konsultasikan masalah laptop Anda via WhatsApp atau telepon.</p>
              </div>
              <div class="step">
                  <div class="step-icon">2</div>
                  <h4>Diagnosa</h4>
                  <p>Bawa ke toko atau kami jemput. Pengecekan menyeluruh oleh teknisi.</p>
              </div>
              <div class="step">
                  <div class="step-icon">3</div>
                  <h4>Konfirmasi</h4>
                  <p>Kami informasikan estimasi biaya dan waktu. Pengerjaan dimulai jika setuju.</p>
              </div>
              <div class="step">
                  <div class="step-icon">4</div>
                  <h4>Selesai & Garansi</h4>
                  <p>Laptop siap diambil/diantar dengan garansi perlindungan optimal.</p>
              </div>
          </div>
      </div>
  </section>

  <div class="container">
      <section class="cta-section">
          <div class="cta-content">
              <h2>Jangan Biarkan Laptop Rusak Menghambat Anda</h2>
              <p>Dapatkan diagnosa akurat hari ini juga dan nikmati promo diskon 15% untuk pelanggan baru.</p>
              <a href="/kontak" class="btn btn-primary" data-link>Chat via WhatsApp</a>
          </div>
      </section>
  </div>
`;

export const ServicesView = () => `
  <section class="hero" style="padding-bottom: 4rem; padding-top: calc(80px + 4rem);">
      <div class="container">
          <h1>Layanan Kami</h1>
          <p>Spesialisasi kami dalam mengembalikan performa laptop Anda.</p>
      </div>
  </section>
  <section class="section">
      <div class="container">
           <div class="features-grid">
               <div class="feature-card">
                  <h3>Mati Total (Matot)</h3>
                  <p>Perbaikan jalur kelistrikan, ic power, dan masalah sirkuit mainboard (motherboard) yang menyebabkan laptop tidak bisa nyala sama sekali.</p>
               </div>
               <div class="feature-card">
                  <h3>Ganti LCD / Layar Pecah</h3>
                  <p>Penggantian layar panel LCD/LED yang pecah, bergaris, blank putih, atau kedap-kedip dengan sparepart original bergaransi.</p>
               </div>
               <div class="feature-card">
                  <h3>Upgrade SSD / RAM</h3>
                  <p>Tingkatkan performa laptop lambat jadul dengan memasang SSD berkecepatan tinggi atau menambah kapasitas Memory RAM.</p>
               </div>
               <div class="feature-card">
                  <h3>Service Engsel Casing</h3>
                  <p>Perbaikan engsel patah, casing retak, bezel terlepas agar laptop bisa dibuka-tutup dengan aman dan rapi kembali.</p>
               </div>
               <div class="feature-card">
                  <h3>Troubleshoot Software</h3>
                  <p>Install ulang OS, penghapusan virus/malware, recovery data hilang, dan perbaikan blue screen (BSOD).</p>
               </div>
               <div class="feature-card">
                  <h3>Overheating / Panas</h3>
                  <p>Pembersihan total debu dari kipas (fan) heksing dan penggantian thermal paste premium untuk suhu dingin dan awet.</p>
               </div>
           </div>
      </div>
  </section>
`;

export const ContactView = () => `
  <section class="hero" style="padding-bottom: 4rem; padding-top: calc(80px + 4rem);">
      <div class="container">
          <h1>Hubungi Kami</h1>
          <p>Punya keluhan soal laptop? Jangan ragu hubungi kami untuk konsultasi gratis.</p>
      </div>
  </section>
  <section class="section" style="padding-top: 0;">
      <div class="container text-center" style="max-width: 600px;">
          <div style="background: var(--color-light); border-radius: var(--radius-lg); padding: 3rem; margin-top: 2rem;">
              <h2 style="margin-bottom: 1rem;">Konsultasi Cepat Via WhatsApp</h2>
              <p style="color: var(--color-gray); margin-bottom: 2rem;">Admin kami siap merespon keluhan Anda dari jam 08.00 - 20.00 WIB setiap harinya.</p>
              
              <a href="#" class="btn btn-primary" style="width: 100%; padding: 1rem; font-size: 1.1rem; background-color: #25D366; color: white;">
                 <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>
                 Chat Sekarang: +62 812 3456 7890
              </a>
          </div>
      </div>
  </section>
`;

export const NotFoundView = () => `
  <section class="hero hero-404" style="height: 60vh; justify-content: center;">
      <div class="container">
          <h1 style="font-size: 6rem; color: var(--color-primary); margin-bottom: 0;">404</h1>
          <h2 style="font-size: 2rem; margin-bottom: 1rem;">Halaman Tidak Ditemukan</h2>
          <p style="margin-bottom: 2rem;">Maaf, halaman yang Anda cari tidak tersedia atau sedang diperbaiki.</p>
          <a href="/" class="btn btn-primary" data-link>Kembali ke Beranda</a>
      </div>
  </section>
`;
