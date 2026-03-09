
function totalBelanja(hargaBarang, jumlahBarang, ongkir) {
    const total = (hargaBarang * jumlahBarang) + ongkir
    return total
}
console.log("Total Pembayaran: " + totalBelanja(10,5,3))

const luasPersegiPanjang = (panjang, lebar) => {
    const luas = panjang * lebar
    return luas
}
console.log("Luas Persegi Panjang: " + luasPersegiPanjang(23, 14))