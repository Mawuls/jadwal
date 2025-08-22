// script.js

document.addEventListener('DOMContentLoaded', () => {
    // Menghilangkan class 'loading' setelah 1.5 detik untuk memulai animasi CSS
    setTimeout(() => {
        document.body.classList.remove('loading');
    }, 1500);

    const schedule = {
        'Minggu': {
            dayName: 'Minggu',
            subjects: ['Istirahat', 'Liburan', 'Santai'],
            dressCode: 'Bebas'
        },
        'Senin': {
            dayName: 'Senin',
            subjects: ['Matematika', 'Ekonomi', 'PAI'],
            dressCode: 'Serba Putih' // Contoh
        },
        'Selasa': {
            dayName: 'Selasa',
            subjects: ['Bahasa Indonesia', 'PKN', 'Biologi'],
            dressCode: 'Putih Abu' // Contoh
        },
        'Rabu': {
            dayName: 'Rabu',
            subjects: ['Sejarah Indonesia', 'Fisika', 'Geografi', 'Informatika'],
            dressCode: 'Pramuka' // Contoh
        },
        'Kamis': {
            dayName: 'Kamis',
            subjects: ['Sosiologi', 'Kimia', 'Penjaskes'],
            dressCode: 'Putih Abu & OlahRaga' // Contoh
        },
        'Jumat': {
            dayName: 'Jumat',
            subjects: ['Agama', 'Bahasa Inggris', 'Seni Budaya'],
            dressCode: 'Baju Tunik Putih & Rok Hitam' // Contoh
        },
        'Sabtu': {
            dayName: 'Sabtu',
            subjects: ['Ekstrakurikuler', 'Persiapan Ujian'],
            dressCode: 'Baju Eskul' // Contoh
        }
    };

    const days = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];
    const today = new Date();
    const todayIndex = today.getDay(); // 0 = Minggu, 1 = Senin, dst.
    const todayName = days[todayIndex];

    // Mengambil elemen HTML berdasarkan ID
    const dayTitle = document.getElementById('day-title');
    const scheduleList = document.getElementById('schedule-list');
    const dressCodeText = document.getElementById('dress-code');
    const scheduleTitle = document.getElementById('schedule-title');

    // Menampilkan judul hari ini
    dayTitle.textContent = todayName;
    scheduleTitle.textContent = `Jadwal Hari ${todayName}`;

    // Mendapatkan data jadwal untuk hari ini
    const todaySchedule = schedule[todayName];

    // Memuat jadwal pelajaran ke dalam list
    if (todaySchedule && todaySchedule.subjects) {
        todaySchedule.subjects.forEach(subject => {
            const listItem = document.createElement('li');
            listItem.textContent = subject;
            scheduleList.appendChild(listItem);
        });
    } else {
        const listItem = document.createElement('li');
        listItem.textContent = 'Tidak ada jadwal hari ini.';
        scheduleList.appendChild(listItem);
    }

    // Memuat dress code
    if (todaySchedule && todaySchedule.dressCode) {
        dressCodeText.textContent = todaySchedule.dressCode;
    } else {
        dressCodeText.textContent = 'Dress code belum tersedia.';
    }

    document.addEventListener('DOMContentLoaded', () => {
    // Menghilangkan class 'loading' setelah 1.5 detik untuk memulai animasi CSS
    setTimeout(() => {
        document.body.classList.remove('loading');
    }, 1500);

    // --- Bagian Jadwal ---
    const schedule = {
        'Minggu': {
            dayName: 'Minggu',
            subjects: ['Istirahat', 'Liburan', 'Santai'],
            dressCode: 'Baju Tidur'
        },
        'Senin': {
            dayName: 'Senin',
            subjects: ['Matematika', 'Ekonomi', 'PAI'],
            dressCode: 'Seragam Sekolah'
        },
        'Selasa': {
            dayName: 'Selasa',
            subjects: ['Bahasa Indonesia', 'PKN', 'Biologi'],
            dressCode: 'Seragam Batik'
        },
        'Rabu': {
            dayName: 'Rabu',
            subjects: ['Sejarah Indonesia', 'Fisika', 'Geografi', 'Informatika'],
            dressCode: 'Baju Olahraga'
        },
        'Kamis': {
            dayName: 'Kamis',
            subjects: ['Sosiologi', 'Kimia', 'Penjaskes'],
            dressCode: 'Pakaian Bebas Rapi'
        },
        'Jumat': {
            dayName: 'Jumat',
            subjects: ['Agama', 'Bahasa Inggris', 'Seni Budaya'],
            dressCode: 'Baju Muslim'
        },
        'Sabtu': {
            dayName: 'Sabtu',
            subjects: ['Ekstrakurikuler', 'Persiapan Ujian'],
            dressCode: 'Pakaian Pramuka'
        }
    };

    const days = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];
    const today = new Date();
    const todayIndex = today.getDay();
    const todayName = days[todayIndex];

    const dayTitle = document.getElementById('day-title');
    const scheduleList = document.getElementById('schedule-list');
    const dressCodeText = document.getElementById('dress-code');
    const scheduleTitle = document.getElementById('schedule-title');

    dayTitle.textContent = todayName;
    scheduleTitle.textContent = `Jadwal Hari ${todayName}`;

    const todaySchedule = schedule[todayName];

    if (todaySchedule && todaySchedule.subjects) {
        todaySchedule.subjects.forEach(subject => {
            const listItem = document.createElement('li');
            listItem.textContent = subject;
            scheduleList.appendChild(listItem);
        });
    } else {
        const listItem = document.createElement('li');
        listItem.textContent = 'Tidak ada jadwal hari ini.';
        scheduleList.appendChild(listItem);
    }

    if (todaySchedule && todaySchedule.dressCode) {
        dressCodeText.textContent = todaySchedule.dressCode;
    } else {
        dressCodeText.textContent = 'Dress code belum tersedia.';
    }

    // --- Bagian Coret-coret ---
    const canvas = document.getElementById('drawingCanvas');
    const ctx = canvas.getContext('2d');
    const colorPicker = document.getElementById('colorPicker');
    const clearBtn = document.getElementById('clearBtn');

    // Menyesuaikan ukuran kanvas agar sesuai dengan ukuran layar
    canvas.width = document.querySelector('.container').clientWidth * 0.9;
    canvas.height = 300;

    let isDrawing = false;

    // Menggambar saat mouse digerakkan
    function draw(e) {
        if (!isDrawing) return;

        ctx.strokeStyle = colorPicker.value;
        ctx.lineWidth = 5;
        ctx.lineCap = 'round';
        ctx.lineTo(e.clientX - canvas.offsetLeft, e.clientY - canvas.offsetTop);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(e.clientX - canvas.offsetLeft, e.clientY - canvas.offsetTop);
    }

    // Event listener untuk memulai menggambar (untuk mouse)
    canvas.addEventListener('mousedown', (e) => {
        isDrawing = true;
        ctx.beginPath();
        ctx.moveTo(e.clientX - canvas.offsetLeft, e.clientY - canvas.offsetTop);
    });

    // Event listener untuk menghentikan menggambar (untuk mouse)
    canvas.addEventListener('mouseup', () => {
        isDrawing = false;
        ctx.beginPath();
    });

    // Event listener untuk menggambar saat mouse digerakkan
    canvas.addEventListener('mousemove', draw);

    // Event listener untuk tombol hapus
    clearBtn.addEventListener('click', () => {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
    });

    // Fitur responsif untuk perangkat sentuh
    canvas.addEventListener('touchstart', (e) => {
        isDrawing = true;
        ctx.beginPath();
        ctx.moveTo(e.touches[0].clientX - canvas.offsetLeft, e.touches[0].clientY - canvas.offsetTop);
    });

    canvas.addEventListener('touchmove', (e) => {
        if (!isDrawing) return;
        ctx.strokeStyle = colorPicker.value;
        ctx.lineWidth = 5;
        ctx.lineCap = 'round';
        ctx.lineTo(e.touches[0].clientX - canvas.offsetLeft, e.touches[0].clientY - canvas.offsetTop);
        ctx.stroke();
        e.preventDefault();
        ctx.beginPath();
        ctx.moveTo(e.touches[0].clientX - canvas.offsetLeft, e.touches[0].clientY - canvas.offsetTop);
    });

    canvas.addEventListener('touchend', () => {
        isDrawing = false;
        ctx.beginPath();
    });
});
    
});