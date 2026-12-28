// Search Service
function searchService() {
    let input = document.getElementById("searchInput").value.toLowerCase();
    let cards = document.querySelectorAll(".service-card");
    let found = false;

    cards.forEach(card => {
        if (card.innerText.toLowerCase().includes(input)) {
            card.style.display = "block";
            found = true;
        } else {
            card.style.display = "none";
        }
    });

    if (!found) {
        alert("Service not found!");
    }
}

// Book Service
function bookService(service) {
    let name = prompt("Enter your name:");
    if (!name) return;

    let phone = prompt("Enter your mobile number:");
    if (!phone) return;

    let date = prompt("Enter booking date (DD-MM-YYYY):");
    if (!date) return;

    let time = prompt("Enter preferred time:");
    if (!time) return;

    alert(
        "Booking Request Submitted Successfully!\n\n" +
        "Service: " + service +
        "\nName: " + name +
        "\nPhone: " + phone +
        "\nDate: " + date +
        "\nTime: " + time
    );
}
