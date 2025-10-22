const apiUrl = `https://api.artic.edu/api/v1/artworks/search?q=inness&fields=id,title,image_id&limit=6`;
const gallery = document.getElementById("gallery");

function fetchArtworks(query) {
  gallery.innerHTML = ""; // Clear previous gallery
  const apiUrl = `https://api.artic.edu/api/v1/artworks/search?q=${query}&fields=id,title,image_id&limit=6`;

  fetch(apiUrl)
    .then(function (response) {
      return response.json();
    })
    .then(function (data) {
      const artworks = data.data;

      for (let i = 0; i < artworks.length; i++) {
        const artwork = artworks[i];
        if (!artwork.image_id) continue;

        const iiifUrl = "https://www.artic.edu/iiif/2";
        const imageUrl =
          iiifUrl + "/" + artwork.image_id + "/full/843,/0/default.jpg";

        // Create image element
        const img = document.createElement("img");
        img.src = imageUrl;
        img.alt = artwork.title;

        // Create a title element
        const title = document.createElement("p");
        title.textContent = artwork.title;

        gallery.appendChild(title);
        gallery.appendChild(img);
      }
    })
    .catch(function (error) {
      console.error(error);
      gallery.innerHTML = "<p>Could not load images. Please try again</p>";
    });
}

// Event listeners for navigation buttons
document.getElementById("inness").addEventListener("click", function () {
  fetchArtworks("inness");
});

document.getElementById("monet").addEventListener("click", function () {
  fetchArtworks("monet");
});

// start with Inness
fetchArtworks("inness");
