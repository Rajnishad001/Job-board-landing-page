// script.js

// Function to handle the navigation buttons
function handleLogin() {
    alert("Log In button clicked! (A modal or redirect would happen here.)");
}

function handlePostJob() {
    alert("Post A Job button clicked! (A redirect to a job posting form would happen here.)");
}

function handleUploadResume() {
    alert("Upload Your Resume clicked! (This would open a file dialog.)");
    // In a real application, you would add code here to trigger a file input click:
    // document.getElementById('file-input').click();
}

// Function to handle the search form submission
document.getElementById('job-search-form').addEventListener('submit', function(event) {
    event.preventDefault(); // Stop the default form submission
    
    // Get values from the search fields
    const keyword = this.children[0].value;
    const location = this.children[1].value;
    const category = this.children[2].value;

    if (keyword || location || category) {
        console.log(`Searching for: Keyword='${keyword}', Location='${location}', Category='${category}'`);
        alert(`Searching for jobs... Results for '${keyword}' would load here!`);
    } else {
        alert("Please enter a keyword, location, or category to search.");
    }
});