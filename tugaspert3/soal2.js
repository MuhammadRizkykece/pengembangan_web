// Soal 2
function jajanBoba(uang, callback) {
  setTimeout(() => {
    const hargaBoba = 5000;
    if (uang >= hargaBoba) {
      console.log("kamu jajan boba dengan harga Rp. 5000");
      const sisa = uang - hargaBoba;
      console.log("sisa uang kamu Rp. " + sisa);
      if (callback) callback(sisa);
    } else {
      console.log("Maaf uang kamu belum cukup untuk membeli boba");
      console.log("Sisa uang kamu sebesar Rp. " + uang);
    }
  }, 5000);
}

function jajanSeblak(uang) {
  setTimeout(() => {
    const hargaSeblak = 8000;
    if (uang >= hargaSeblak) {
      console.log("kamu jajan seblak dengan harga Rp. 8000");
      const sisa = uang - hargaSeblak;
      console.log("sisa uang kamu sebesar Rp. " + sisa);
    } else {
      console.log("Maaf uang kamu belum cukup untuk membeli seblak");
      console.log("Sisa uang kamu sebesar Rp. " + uang);
    }
  }, 9000);
}

// Contoh penggunaan
jajanBoba(20000, jajanSeblak);
jajanBoba(10000, jajanSeblak);
