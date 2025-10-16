function simulateApiCall() {
    return new Promise((resolve) => {
        // Show loading state
        document.getElementById('loading').style.display = 'block';

        setTimeout(() => {
            resolve({
                data: 'API response data',
                status: 200
            });
        }, 4000);
    })
}

simulateApiCall()
    .then(response => {
        // Hide loading state
        document.getElementById('loading').style.display = 'none';
        console.log('API Response:', response);
    })