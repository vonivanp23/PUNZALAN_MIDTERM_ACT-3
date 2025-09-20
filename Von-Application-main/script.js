document.addEventListener('DOMContentLoaded', () => {
    // Get references to your HTML elements
    const updateButton = document.getElementById('updateButton');
    const heroTitle = document.getElementById('hero-title'); // Corrected ID
    const heroDescription = document.getElementById('hero-description'); // Corrected ID
    const imageUpload = document.getElementById('imageUpload');
    const imagePreview = document.getElementById('imagePreview');
    const heroImage = document.getElementById('hero-image'); // Corrected ID
    const titleInput = document.getElementById('titleInput');
    const descriptionTextarea = document.getElementById('descriptionTextarea');

    // Check if elements exist before adding listeners (defensive coding)
    if (updateButton && heroTitle && heroDescription && imageUpload && imagePreview && heroImage && titleInput && descriptionTextarea) {
        // Add a click event listener to the "Update" button
        updateButton.addEventListener('click', () => {
            // Update the hero section's title and description with the input values
            heroTitle.textContent = titleInput.value;
            heroDescription.textContent = descriptionTextarea.value;
        });

        // Add a change event listener to the file input for the image
        imageUpload.addEventListener('change', (event) => {
            // FIX IS HERE: Access the first file in the FileList
            const file = event.target.files[0]; // <--- Changed from event.target.files to event.target.files[0]

            if (file) {
                // Use FileReader to read the uploaded image file
                const reader = new FileReader();
                reader.onload = function(e) {
                    // Set the new image source for both the preview and the hero section
                    imagePreview.src = e.target.result;
                    heroImage.src = e.target.result;
                };
                reader.readAsDataURL(file); // Read the file as a data URL
            }
        });
    } else {
        console.error("One or more required HTML elements not found in the DOM.");
    }
});