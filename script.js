document.addEventListener('DOMContentLoaded', () => {
    const categoryButtons = document.querySelectorAll('.category-btn');

    categoryButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Hapus kelas 'active' dari semua tombol
            categoryButtons.forEach(btn => btn.classList.remove('active'));
            
            // Tambahkan kelas 'active' ke tombol yang diklik
            this.classList.add('active');
            
            // Di sini Anda akan menambahkan logika untuk memuat produk yang sesuai (menggunakan Framework/API)
            console.log('Kategori aktif: ' + this.textContent);
        });
    });
});