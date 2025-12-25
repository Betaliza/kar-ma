// Mesaj balonlarını sırayla göstermek için
const startBtn = document.getElementById("start-btn");
const bubbles = document.querySelectorAll(".bubble");
const chatBody = document.getElementById("chat-body");

// Başlat butonuna tıklayınca mesajlar animasyonlu gelsin
startBtn.addEventListener("click", () => {
    let index = 0;

    startBtn.disabled = true;
    startBtn.style.opacity = "0.8";
    startBtn.textContent = "Mesajlar yükleniyor... 💬";

    const interval = setInterval(() => {
        if (index >= bubbles.length) {
            clearInterval(interval);
            startBtn.textContent = "Hepsini okuduğun için teşekkür ederim ❤️";
            return;
        }

        // Balonu göster
        bubbles[index].classList.remove("hidden");
        bubbles[index].style.opacity = "1";

        // En alta kaydır
        if (chatBody) {
            chatBody.scrollTop = chatBody.scrollHeight;
        }

        index++;
    }, 900);
});

// Bugünün tarihini otomatik yaz (footer'daki span içine)
const todaySpan = document.getElementById("today-date");
if (todaySpan) {
    const today = new Date();
    const day = String(today.getDate()).padStart(2, "0");
    const month = String(today.getMonth() + 1).padStart(2, "0");
    const year = today.getFullYear();
    todaySpan.textContent = `${day}.${month}.${year}`;
}