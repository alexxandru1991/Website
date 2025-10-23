document.addEventListener('DOMContentLoaded', () => {

    // --- Visitor Count Logic ---
    function fetchVisitorCount() {
        console.log("Fetching visitor count...");
        fetch('/count')
            .then(response => {
                if (!response.ok) {
                    throw new Error('Network response was not ok');
                }
                return response.json();
            })
            .then(data => {
                console.log("Count received:", data.count);
                document.getElementById('visitorCount').textContent = data.count;
            })
            .catch(error => console.error('Error fetching visitor count:', error));
    }
    fetchVisitorCount();

    // --- Browser Detection ---
    function isiOS() {
        return /iPad|iPhone|iPod/.test(navigator.userAgent) && !window.MSStream;
    }

    function isFacebookApp() {
        const ua = navigator.userAgent || navigator.vendor || window.opera;
        return ua.indexOf("FBAN") > -1 || ua.indexOf("FBAV") > -1;
    }

    const header = document.querySelector('.header');
    const mainContent = document.querySelector('main');
    const standardGap = 5; // The desired gap in pixels for standard browsers

    const isFacebookiOS = isiOS() && isFacebookApp();
    if (isFacebookiOS) {
        document.body.classList.add('is-facebook-ios-browser');
    }
    
    // --- Dynamic Header Adjustment ---
    function adjustContentForHeader() {
        if (header && mainContent) {
            const headerHeight = header.offsetHeight;
            
            // Adjust margin based on browser type
            if (!document.body.classList.contains('is-facebook-ios-browser')) {
                // For standard browsers, add the 5px gap
                mainContent.style.marginTop = `${headerHeight + standardGap}px`;
            } else {
                // For Facebook iOS, remove the margin as CSS handles it
                mainContent.style.marginTop = '0';
            }
        }
    }
    
    // Initial adjustment on page load and on window resize
    window.addEventListener('load', adjustContentForHeader);
    window.addEventListener('resize', adjustContentForHeader);
});
