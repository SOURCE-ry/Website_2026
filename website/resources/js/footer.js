fetch (`/resources/components/footer.html`)
    .then(response => response.text())
    .then(html => {
        // Insert the footer HTML into the page
        document.getElementById('footer').innerHTML = html;
    });