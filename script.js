
const GITHUB_API =
    "https://api.github.com/repos/Gaboom63/Eatermon-Website/contents/images";

const gallery = document.querySelector(".gallery-container");
const prevArrow = document.getElementById("prev-arrow");
const nextArrow = document.getElementById("next-arrow");

const IMAGE_EXTENSIONS = /\.(png|jpe?g|gif|webp|avif|svg)$/i;

function formatName(filename) {
    return filename
        .replace(/\.[^.]+$/, "")
        .replace(/[_-]+/g, " ")
        .trim();
}

function createGalleryItem(file) {
    const item = document.createElement("div");
    item.className = "gallery-item";

    const image = document.createElement("img");
    image.src = file.download_url;
    image.alt = formatName(file.name);
    image.loading = "lazy";

    const name = document.createElement("p");
    name.textContent = formatName(file.name);

    item.append(image, name);

    return item;
}

async function loadGallery() {
    gallery.textContent = "Loading Eatermon...";

    try {
        const response = await fetch(GITHUB_API);

        if (!response.ok) {
            throw new Error(`GitHub API returned ${response.status}`);
        }

        const files = await response.json();

        const images = files
            .filter(file =>
                file.type === "file" &&
                IMAGE_EXTENSIONS.test(file.name)
            )
            .sort((a, b) =>
                a.name.localeCompare(b.name, undefined, {
                    numeric: true,
                    sensitivity: "base"
                })
            );

        gallery.replaceChildren();

        if (images.length === 0) {
            gallery.textContent = "No Eatermon images found.";
            return;
        }

        for (const image of images) {
            gallery.appendChild(createGalleryItem(image));
        }

    } catch (error) {
        console.error("Failed to load Eatermon gallery:", error);
        gallery.textContent = "Unable to load Eatermon gallery.";
    }
}

// Gallery navigation
prevArrow?.addEventListener("click", () => {
    gallery.scrollBy({
        left: -300,
        behavior: "smooth"
    });
});

nextArrow?.addEventListener("click", () => {
    gallery.scrollBy({
        left: 300,
        behavior: "smooth"
    });
});

// Initialize
loadGallery();
