const karakter = {
    nama: "Alvi Febrianno",
    kelas: "X RPL 6",
    hobi: "terbang"
};

console.log(karakter.nama);     //Dot notation
console.log(karakter.kelas);    //Dot notation
console.log(karakter.hobi);     //Dot notation

console.log(karakter["nama"]);     //Bracket Notation
console.log(karakter["kelas"]);    //Bracket Notation
console.log(karakter["hobi"]);     //Bracket Notation

karakter.kelas = "X RPL 2";         //Mengubah nilai properti
karakter.citacita = "kapal laut"    //Menambah properti baru