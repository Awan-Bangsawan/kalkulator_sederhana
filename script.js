function user(pilihanUser) {
    // Ubah gambar player
    document.getElementById("hasil-user-img").src =
        `image/batu gunting kertas/${pilihanUser}.png`;

    // Pilihan bot random
    const pilihan = ["batu", "gunting", "kertas"];
    const bot = pilihan[Math.floor(Math.random() * 3)];

    // Ubah gambar bot
    const botPlace = document.getElementById("hasil-komputer-img");
    botPlace.innerHTML = `<img src="image/batu gunting kertas/${bot}.png" width="150" height="150">`;

    // Tentukan hasil
    let hasil = "";

    if (pilihanUser === bot) {
        hasil = "SERI 😐";
    } else if (
        (pilihanUser === "batu" && bot === "gunting") ||
        (pilihanUser === "gunting" && bot === "kertas") ||
        (pilihanUser === "kertas" && bot === "batu")
    ) {
        hasil = "MENANG 😎🔥";
    } else {
        hasil = "KALAH 😭";
    }

    document.getElementById("hasil").innerText = hasil;
}
