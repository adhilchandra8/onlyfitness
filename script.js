// Function to show a specific page and hide others
function showPage(pageId) {
    // Hide all pages
    const pages = document.querySelectorAll('.page');
    pages.forEach(page => {
        page.classList.remove('active');
    });

    // Show the selected page
    const selectedPage = document.getElementById(pageId);
    if (selectedPage) {
        selectedPage.classList.add('active');
    }

    // Scroll to top
    window.scrollTo(0, 0);
}

// Function to show a specific topic page (just calls showPage with the topic ID)
function showTopic(topicId) {
    showPage(topicId);
}

// Initialize the page - show home page by default when the content is loaded
document.addEventListener('DOMContentLoaded', function() {
    showPage('home-page');
});