
/* ============================
   CRUD STOK BIBIT BABI
   ============================ */

function loadBibit() {
    let bibit = JSON.parse(localStorage.getItem("stokBibit")) || [];
    let rows = "";

    bibit.forEach((item, index) => {
        rows += `
            <tr>
                <td>${item.nama}</td>
                <td>${item.stok}</td>
                <td>
                    <button onclick="editBibit(${index})">Edit</button>
                    <button onclick="deleteBibit(${index})">Hapus</button>
                </td>
            </tr>
        `;
    });

    document.querySelector("#tableBibit tbody").innerHTML = rows;
}

function addBibit() {
    let nama = document.getElementById("bibit-name").value;
    let stok = document.getElementById("bibit-stock").value;

    if (!nama || !stok) {
        alert("Isi semua data bibit!");
        return;
    }

    let bibit = JSON.parse(localStorage.getItem("stokBibit")) || [];
    bibit.push({ nama, stok });

    localStorage.setItem("stokBibit", JSON.stringify(bibit));
    loadBibit();

    document.getElementById("bibit-name").value = "";
    document.getElementById("bibit-stock").value = "";
}

function deleteBibit(index) {
    let bibit = JSON.parse(localStorage.getItem("stokBibit")) || [];
    bibit.splice(index, 1);

    localStorage.setItem("stokBibit", JSON.stringify(bibit));
    loadBibit();
}

function editBibit(index) {
    let bibit = JSON.parse(localStorage.getItem("stokBibit")) || [];
    let oldData = bibit[index];

    let newNama = prompt("Edit jenis bibit:", oldData.nama);
    let newStok = prompt("Edit stok bibit:", oldData.stok);

    if (!newNama || !newStok) {
        alert("Data tidak boleh kosong ya B!");
        return;
    }

    bibit[index].nama = newNama;
    bibit[index].stok = newStok;

    localStorage.setItem("stokBibit", JSON.stringify(bibit));
    loadBibit();
}



/* ============================
   LOAD SEMUA SAAT DASHBOARD DIBUKA
   ============================ */

document.addEventListener("DOMContentLoaded", () => {
    loadBibit();
});

