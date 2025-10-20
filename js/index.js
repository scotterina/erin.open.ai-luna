const apiUrl = `https://api.artic.edu/api/v1/artworks/search?q=inness`;

// links to artwork I like just in case https://www.artic.edu/artworks/30701/the-old-mill?fields=id,title,image_id
// & https://www.artic.edu/artworks/65170/afterglow
// & https://www.artic.edu/artworks/110561/a-silver-morning

fetch(apiURL)
  .then((response) => {
    if (!response.ok) {
      throw new Error("Failed to fetch images. Please try again.");
    }
    return response.json();
  })
  .then((data) => {
    console.log(data);
  })
  .catch((error) => {
    console.error("Could not fetch images:", error);
  });
