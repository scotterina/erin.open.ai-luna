const apiUrl = `https://api.artic.edu/api/v1/artworks/search?q=inness&fields=id,title,image_id&limit=6`;

fetch(apiUrl)
  .then(function (response) {
    // convert response to JSON
    return response.json();
  })
  .then(function (data) {
    const gallery = document.getElementById("gallery");
    for (let i = 0; i < data.data.length; i++) {
      const artwork = data.data[i];
      const imageId = artwork.image_id;
      if (!imageId) continue;

      const iiifUrl = "https://www.artic.edu/iiif/2"; // base URL
      const imageUrl = iiifUrl + "/" + imageId + "/full/843,/0/default.jpg";

      const img = document.createElement("img");
      img.src = imageUrl;
      gallery.appendChild(img);
    }
  })
  .catch(function (error) {
    console.error(error);
  });
// links to artwork I like just in case https://www.artic.edu/artworks/30701/the-old-mill?fields=id,title,image_id
// & https://www.artic.edu/artworks/65170/afterglow
// & https://www.artic.edu/artworks/110561/a-silver-morning
// & https://www.artic.edu/artworks/144969/the-interior-of-the-palm-house-on-the-pfaueninsel-near-potsdam
// & https://www.artic.edu/artworks/5848/landscape-with-saint-john-on-patmos
