const koleksiBuku = [];
const STORAGE_KEY = "BOOKSHELF_APP";

document.addEventListener("DOMContentLoaded", function () {
    const form = document.getElementById("bookForm");
    mendapatkanData();
    
    form.addEventListener('submit', function (event) {
        event.preventDefault();
        tambahBuku();
    });

    const kolomPencarian = document.getElementById("searchBook");

    kolomPencarian.addEventListener("submit", function (event) {
        event.preventDefault();
        cariBuku();
    });

    const checkboxSelesai = document.getElementById("bookFormIsComplete");
    const spanStatus = document.querySelector("#bookFormSubmit span");

    checkboxSelesai.addEventListener("change", function () {
        if (checkboxSelesai.checked) {
            spanStatus.textContent = "Selesai Dibaca";
        } else {
            spanStatus.textContent = "Belum Selesai Dibaca";
        }
    });
});

function tambahBuku() {
    const namaBuku = document.getElementById("bookFormTitle").value;
    const pengarang = document.getElementById("bookFormAuthor").value;
    const tahun = document.getElementById("bookFormYear").value;
    const isComplete = document.getElementById("bookFormIsComplete").checked;

    const objekBuku = {
        id: +new Date(),
        title: namaBuku,
        author: pengarang,
        year: Number(tahun),
        isComplete: isComplete
    };

    console.log(namaBuku, pengarang, tahun, isComplete);

    koleksiBuku.unshift(objekBuku);
    tampilkanBuku();
    simpanData();

    document.getElementById("bookForm").reset();

    document.querySelector("#bookFormSubmit span").innerText = "Belum Selesai Dibaca";
    
    console.log(koleksiBuku);

    document.getElementById("searchBookTitle").value = "";
}

function tampilkanBuku() {
    const belumSelesaiDibaca = document.getElementById("incompleteBookList");
    const sudahSelesaiDibaca = document.getElementById("completeBookList");

    belumSelesaiDibaca.innerHTML = "";
    sudahSelesaiDibaca.innerHTML = "";

    for (const buku of koleksiBuku) {
        const elemenBuku = document.createElement("div");
        elemenBuku.setAttribute("data-bookid", buku.id);
        elemenBuku.setAttribute ("data-testid", "bookItem");

        elemenBuku.innerHTML = `
        <h3 data-testid="bookItemTitle">${buku.title}</h3>
        <p data-testid="bookItemAuthor">Penulis: ${buku.author}</p>
        <p data-testid="bookItemYear">Tahun: ${buku.year}</p>
        `;

        const tombolKontainer = document.createElement("div");

        const tombolSelesai = document.createElement("button");
        tombolSelesai.innerText = buku.isComplete ? "Belum Selesai Dibaca" : "Selesai Dibaca";
        tombolSelesai.setAttribute("data-testid", "bookItemIsCompleteButton");

        tombolSelesai.addEventListener("click", function () {
            ubahStatusBuku(buku.id);
        });

        const tombolHapus = document.createElement("button");
        tombolHapus.innerText = "Hapus Buku";
        tombolHapus.setAttribute("data-testid", "bookItemDeleteButton");

        tombolHapus.addEventListener("click", function () {
            hapusBuku(buku.id);
        });

        const tombolUbah = document.createElement("button");
        tombolUbah.innerText = "Edit Buku";
        tombolUbah.setAttribute("data-testid", "bookItemEditButton");

        tombolUbah.addEventListener("click", function () {
            const judulBaru = prompt("Masukkan judul baru:", buku.title);
            const penulisBaru = prompt("Masukkan penulis baru:", buku.author);
            const tahunBaru = prompt("Masukkan tahun baru:", buku.year);

            if (judulBaru !== null && penulisBaru !== null && tahunBaru !== null) {
                buku.title = judulBaru;
                buku.author = penulisBaru;
                buku.year = parseInt(tahunBaru);
                tampilkanBuku();
                simpanData();
            }
        });

        tombolKontainer.append(tombolSelesai, tombolHapus, tombolUbah);
        elemenBuku.append(tombolKontainer);

        if (buku.isComplete === true) {
            sudahSelesaiDibaca.prepend(elemenBuku);
        } else {
            belumSelesaiDibaca.prepend(elemenBuku);
        }
    }
}

function hapusBuku(bookId) {
    const bukuYangInginDihapus = koleksiBuku.findIndex(function (buku) {
        return buku.id === bookId;
    });

    if (bukuYangInginDihapus !== -1) {
        koleksiBuku.splice(bukuYangInginDihapus, 1);
        tampilkanBuku();
        simpanData();
    }
}

function ubahStatusBuku(bookId) {
    const bukuYangInginDiubah = koleksiBuku.find(function (buku) {
        return buku.id === bookId;
    });

    if (bukuYangInginDiubah !== undefined) {
        bukuYangInginDiubah.isComplete = !bukuYangInginDiubah.isComplete;
        tampilkanBuku();
        simpanData();
    }
}

function simpanData() {
    const data = JSON.stringify(koleksiBuku);
    localStorage.setItem(STORAGE_KEY, data);
}

function mendapatkanData() {
    const data = localStorage.getItem(STORAGE_KEY);

    if (data !== null) {
        const dataBuku = JSON.parse(data);

        for (const buku of dataBuku) {
            koleksiBuku.unshift(buku);
        }
    }

    tampilkanBuku();
}

function cariBuku() {
    const kataKunci = document.getElementById("searchBookTitle").value.toLowerCase();

    if (kataKunci === "") {
        tampilkanBuku();
        return;
    }

    const bukuYangDicari = koleksiBuku.filter(function (buku) {
        return buku.title.toLowerCase().includes(kataKunci);
    });

    tampilkanHasilCari(bukuYangDicari);

    document.getElementById("searchBookTitle").value = "";
}

function tampilkanHasilCari(bukuYangDicari) {
    const belumSelesaiDibaca = document.getElementById("incompleteBookList");
    const sudahSelesaiDibaca = document.getElementById("completeBookList");

    belumSelesaiDibaca.innerHTML = "";
    sudahSelesaiDibaca.innerHTML = "";

    for (const buku of bukuYangDicari) {
        const elemenBuku = document.createElement("div");
        elemenBuku.setAttribute("data-bookid", buku.id);
        elemenBuku.setAttribute("data-testid", "bookItem");

        elemenBuku.innerHTML = `
        <h3 data-testid="bookItemTitle">${buku.title}</h3>
        <p data-testid="bookItemAuthor">Penulis: ${buku.author}</p>
        <p data-testid="bookItemYear">Tahun: ${buku.year}</p>
        `;

        const tombolKontainer = document.createElement("div");

        const tombolSelesai = document.createElement("button");
        tombolSelesai.innerText = buku.isComplete ? "Belum Selesai Dibaca" : "Selesai Dibaca";
        tombolSelesai.setAttribute("data-testid", "bookItemIsCompleteButton");

        tombolSelesai.addEventListener("click", function () {
            ubahStatusBuku(buku.id);
        });

        const tombolHapus = document.createElement("button");
        tombolHapus.innerText = "Hapus Buku";
        tombolHapus.setAttribute("data-testid", "bookItemDeleteButton");

        tombolHapus.addEventListener("click", function () {
            hapusBuku(buku.id);
        });

        const tombolUbah = document.createElement("button");
        tombolUbah.innerText = "Edit Buku";
        tombolUbah.setAttribute("data-testid", "bookItemEditButton");

        tombolUbah.addEventListener("click", function () {
            const judulBaru = prompt("Masukkan judul baru:", buku.title);
            const penulisBaru = prompt("Masukkan penulis baru:", buku.author);
            const tahunBaru = prompt("Masukkan tahun baru:", buku.year);

            if (judulBaru !== null && penulisBaru !== null && tahunBaru !== null) {
                buku.title = judulBaru;
                buku.author = penulisBaru;
                buku.year = parseInt(tahunBaru);
                tampilkanBuku();
                simpanData();
            }
        });

        tombolKontainer.append(tombolSelesai, tombolHapus, tombolUbah);
        elemenBuku.append(tombolKontainer);

        if (buku.isComplete === true) {
            sudahSelesaiDibaca.prepend(elemenBuku);
        } else {
            belumSelesaiDibaca.prepend(elemenBuku);
        }
    }
}