
// LIKE SHAYARI ❤️
function likeShayari(button) {

    let card = button.closest(".shayari-card");
    let count = card.querySelector(".like-count");

    if (!count) {
        count = document.createElement("span");
        count.className = "like-count";
        count.innerText = "0";
        button.after(count);
    }

    let liked = button.dataset.liked === "true";
    let total = Number(count.innerText);

    if (liked) {
        total--;
        button.innerText = "❤️ Like";
        button.dataset.liked = "false";
    } else {
        total++;
        button.innerText = "❤️ Liked";
        button.dataset.liked = "true";
    }

    count.innerText = total;
}


// SAVE SHAYARI 🔖
function saveShayari(button) {

    let card = button.closest(".shayari-card");
    let shayari = card.querySelector(".shayari-text").innerText;

    let saved = JSON.parse(localStorage.getItem("savedShayari")) || [];

    if (saved.includes(shayari)) {
        alert("Already Saved ❤️");
        return;
    }

    saved.push(shayari);

    localStorage.setItem("savedShayari", JSON.stringify(saved));

    button.innerText = "✅ Saved";

    alert("Your Shayari is Saved ❤️");
}


// SHOW COMMENT BOX 💬
function showComment(button) {

    let card = button.closest(".shayari-card");
    let box = card.querySelector(".comment-box");

    box.style.display =
        box.style.display === "none" ? "block" : "none";
}


// POST COMMENT
function postComment(button) {

    let card = button.closest(".shayari-card");

    let input = card.querySelector(".comment-box input");
    let comments = card.querySelector(".comments");

    let comment = input.value.trim();

    if (comment === "") {
        alert("Please write a comment!");
        return;
    }

    let p = document.createElement("p");
    p.innerText = "💬 " + comment;

    comments.appendChild(p);

    input.value = "";

    alert("Comment Posted ❤️");
}

function registerUser() {

    let name = document.getElementById("fullName").value;
    let password = document.getElementById("password").value;
    let confirmPassword = document.getElementById("confirmPassword").value;

    if (password !== confirmPassword) {
        alert("Passwords do not match!");
        return false;
    }

    alert("Welcome to Yashii, " + name + " ❤️");

    return false;
}

function displaySavedShayari() {

    let saved = JSON.parse(localStorage.getItem("savedShayari")) || [];

    let savedList = document.getElementById("savedList");

    if (saved.length === 0) {
        savedList.innerHTML = "<p style='color:white;'>No saved Shayari yet 💔</p>";
        return;
    }

    savedList.innerHTML = "";

    saved.forEach(function(shayari, index) {

        let card = document.createElement("div");

        card.style.background = "rgba(255,255,255,0.12)";
        card.style.padding = "18px";
        card.style.margin = "15px 0";
        card.style.borderRadius = "15px";
        card.style.color = "white";

        let text = document.createElement("p");
        text.innerText = shayari;

        let removeButton = document.createElement("button");
        removeButton.innerText = "Remove 🗑️";

        removeButton.onclick = function() {
            saved.splice(index, 1);
            localStorage.setItem("savedShayari", JSON.stringify(saved));
            displaySavedShayari();
        };

        card.appendChild(text);
        card.appendChild(removeButton);

        savedList.appendChild(card);

    });
}

// SEARCH SHAYARI 🔍

function searchShayari() {

    let input = document.getElementById("searchInput").value.toLowerCase();

    let cards = document.querySelectorAll(".shayari-card");

    cards.forEach(function(card) {

        let text = card.innerText.toLowerCase();

        if (text.includes(input)) {
            card.style.display = "block";
        } else {
            card.style.display = "none";
        }

    });
}

// CATEGORY FILTER

function filterShayari(category) {

    let cards = document.querySelectorAll(".shayari-card");

    cards.forEach(function(card) {

        if (category === "all" || card.id === category) {
            card.style.display = "block";
        } else {
            card.style.display = "none";
        }

    });

    // Search box clear करा
    let search = document.getElementById("searchInput");

    if (search) {
        search.value = "";
    }
}
