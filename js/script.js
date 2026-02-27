document.addEventListener("DOMContentLoaded", () => {
    const namaUser = prompt("Selamat datang! Masukkan nama Anda:");
    const headerWelcome = document.getElementById("welcome-text");

    if (namaUser && namaUser.trim() !== "") {
        headerWelcome.innerText = `Hi ${namaUser}, Welcome To Website`;
    } else {
        headerWelcome.innerText = `Hi Guest, Welcome To Website`;
    }

    setInterval(updateJam, 1000);
});

function updateJam() {
    const clock = document.getElementById("clock");
    const sekarang = new Date();
    clock.innerText = sekarang.toLocaleString();
}

const form = document.getElementById("contactForm");

form.addEventListener("submit", (e) => {
    e.preventDefault();

    const nama = document.getElementById("form-name").value;
    const tglLahir = document.getElementById("form-birth").value;
    const gender = document.querySelector('input[name="gender"]:checked').value;
    const pesan = document.getElementById("form-msg").value;

    if (!nama || !tglLahir || !pesan) {
        alert("Mohon lengkapi semua data form!");
        return;
    }

    const outputArea = document.getElementById("form-output");
    outputArea.classList.remove("italic", "text-slate-400");
    outputArea.innerHTML = `
        <div class="space-y-2 border-l-2 border-blue-500 pl-4 not-italic text-slate-100">
            <p><strong>Nama:</strong> ${nama}</p>
            <p><strong>Tgl Lahir:</strong> ${tglLahir}</p>
            <p><strong>Gender:</strong> ${gender}</p>
            <p><strong>Pesan:</strong> ${pesan}</p>
        </div>
    `;

    alert("Form berhasil dikirim!");
});