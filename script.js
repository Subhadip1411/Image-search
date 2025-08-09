const apiKey = "51700302-804161b150f408e92897dbc29";
let page = 1;
let query = "yellow flowers";
let loading = false;

const gallery = document.getElementById("gallery");
const loadingEl = document.getElementById("loading");
const searchInput = document.getElementById("searchInput");
const searchBtn = document.getElementById("searchBtn");

async function fetchImages() {
    if (loading) return;
    loading = true;
    loadingEl.style.display = "block";

    const url = `https://pixabay.com/api/?key=${apiKey}&q=${encodeURIComponent(query)}&image_type=photo&pretty=true&page=${page}&per_page=20`;
    const res = await fetch(url);
    const data = await res.json();

    data.hits.forEach(img => {
        const card = document.createElement("div");
        card.classList.add("image-card");
        card.innerHTML = `
            <img src="${img.webformatURL}" alt="${img.tags}">
            <div class="caption">${img.tags}</div>
        `;
        gallery.appendChild(card);
    });

    loadingEl.style.display = "none";
    loading = false;
}

// Search handler
searchBtn.addEventListener("click", () => {
    query = searchInput.value.trim() || "";
    gallery.innerHTML = "";
    page = 1;
    fetchImages();
});

searchInput.addEventListener("keypress", (e) => {
    if (e.key === "Enter") {
        searchBtn.click();
    }
});

// Infinite scroll
window.addEventListener("scroll", () => {
    if (window.innerHeight + window.scrollY >= document.body.offsetHeight - 200) {
        page++;
        fetchImages();
    }
});

// Initial load
fetchImages();
