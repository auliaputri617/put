        //  Ini adalah awal dari kode JavaScript yang digunakan untuk menjalankan script setelah seluruh elemen HTML selesai dimuat di browser. 
        document.addEventListener('DOMContentLoaded', function() {
            
            //  Baris-baris ini adalah setup awal sebelum logika kalkulator dijalankan.  
            const display = document.getElementById('display');
            const statusImage = document.getElementById('statusImage');
            const buttons = document.querySelectorAll('.btn-calc');

            //  Untuk menyimpan link gambar status kalkulator (normal, sukses, error). Nanti gambar akan diubah sesuai hasil operasi pengguna.
            const imgNormal = 'https://placehold.co/400x100/374151/E5E7EB?text=Kalkulator';
            const imgSuccess = 'https://placehold.co/400x100/16A34A/FFFFFF?text=Sukses!';
            const imgError = 'https://placehold.co/400x100/DC2626/FFFFFF?text=Error!';

            /**
              Untuk mengganti gambar status kalkulator berdasarkan keadaan (normal, sukses, atau error). 
             */
            function changeImage(state) {
                if (state === 'success') {
                    statusImage.src = imgSuccess;
                    statusImage.alt = "Perhitungan Sukses";
                } else if (state === 'error') {
                    statusImage.src = imgError;
                    statusImage.alt = "Error Perhitungan";
                } else {
                    //  Jelaskan Kodingan ini apa 
                    statusImage.src = imgNormal;
                    statusImage.alt = "Status Kalkulator";
                }
            }

            /**
              Untuk mengosongkan layar kalkulator dan mengembalikan gambar status ke normal.
             */
            function clearDisplay() {
                display.value = '';
                changeImage('normal'); // Memanggil function untuk merubah gambar
            }

            /**
              Untuk menghapus karakter terakhir di layar kalkulator. 
             */
            function deleteLastChar() {
                display.value = display.value.slice(0, -1);
            }

            /**
              Untuk menambahkan angka atau operator ke layar kalkulator saat tombol diklik. 
             */
            function appendToDisplay(value) {
                display.value += value;
            }

            /**
              Untuk menghitung hasil ekspresi matematika di layar kalkulator ketika tombol "=" ditekan. 
             */
            function calculateResult() {
                //  Jelaskan Kodingan ini apa 
                if (display.value === '') {
                    changeImage('error');
                    display.value = 'Kosong!';
                    //  Jelaskan Kodingan ini apa 
                    setTimeout(clearDisplay, 1500);
                    return;
                }

                try {
                    //  Ini adalah fungsi bawaan JavaScript yang dapat mengeksekusi string sebagai kode JavaScript. 
                    let result = eval(display.value
                        .replace(/%/g, '/100') //  Dipakai sebelum menghitung ekspresi di kalkulator untuk menangani simbol persen %
                    ); 
                    
                    //  Bagian ini hanya dijalankan jika hasil perhitungan valid. 
                    if (isFinite(result)) {
                        display.value = result;
                        changeImage('success'); //  Jelaskan Kodingan ini apa 
                    } else {
                        throw new Error("Hasil tidak valid");
                    }

                } catch (error) {
                    console.error("Error kalkulasi:", error);
                    display.value = 'Error';
                    changeImage('error'); //  Yang menangani hasil tidak valid atau error saat perhitungan.
                    setTimeout(clearDisplay, 1500);
                }
            }


            //  Bagian kode yang mengatur interaksi tombol pada kalkulator. 
            buttons.forEach(button => {
                button.addEventListener('click', () => {
                    const value = button.getAttribute('data-value');

                    //  Bagian struktur kontrol switch untuk tombol kalkulator. 
                    switch(value) {
                        case 'C':
                            //  Melanjutkan struktur switch untuk tombol kalkulator.
                            clearDisplay();
                            break;
                        case 'DEL':
                            //  Lanjut ke case tombol = pada switch kalkulator.
                            deleteLastChar();
                            break;
                        case '=':
                            //  Lanjut ke bagian default dari switch kalkulator. 
                            calculateResult();
                            break;
                        default:
                            //  Bagian akhir switch-case dan event listener tombol
                            if (statusImage.src === imgSuccess || statusImage.src === imgError) {
                                clearDisplay();
                            }
                            appendToDisplay(value);
                            break;
                    }
                });
            });

            //  Bagian kode keyboard support untuk kalkulator. Ini memungkinkan user menekan tombol keyboard, bukan hanya klik tombol di layar. 
            document.addEventListener('keydown', (e) => {
                const key = e.key;

                if (key >= '0' && key <= '9' || key === '.' || key === '+' || key === '-' || key === '*' || key === '/' || key === '%') {
                    if (statusImage.src === imgSuccess || statusImage.src === imgError) {
                        clearDisplay();
                    }
                    appendToDisplay(key);
                    e.preventDefault();
                } else if (key === 'Enter' || key === '=') {
                    calculateResult();
                    e.preventDefault();
                } else if (key === 'Backspace') {
                    deleteLastChar();
                    e.preventDefault();
                } else if (key === 'Escape' || key.toLowerCase() === 'c') {
                    clearDisplay();
                    e.preventDefault();
                }
            });

        });