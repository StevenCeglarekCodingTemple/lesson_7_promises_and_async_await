// Assignment: Loading State Manager
// Objective: Create a loading state system using 
// Promises and timing functions

// Requirements:

// Create an HTML page with:

// A button to start a process
// A loading spinner/indicator
// A results area

// Implement a function that simulates a 
// long-running operation (3-5 seconds)

// Show loading state while operation runs

// Display success/error message when complete

// Use Promises for the async operation

// Expected Outcome: Students understand practical application of Promises in UI

// Extension: Add a progress bar that updates during the operation

function longRunningOperation() {
    return new Promise((resolve, reject) => {
        const duration = Math.random() * 2000 + 3000; // 3-5 seconds
        const shouldFail = Math.random() < 0.2; // 20% chance to fail

        setTimeout(() => {
        
            if(shouldFail) {
                reject(new Error('Operation failed due to network issues'));
            } else {
                resolve({
                    message: 'Operation completed successfully!!',
                    duration: Math.round(duration / 1000),
                    timestamp: new Date().toISOString(),
                    data: {
                        processed: Math.floor(Math.random() * 1000),
                        status: 'completed'
                    }
                });
            }
        }, duration);
    })
}

function showLoading() {
    const loading = document.getElementById('loading');
    const result = document.getElementById('result');
    const startBtn = document.getElementById('startBtn');

    // Show loading, hide result, disable button
    loading.style.display = 'block';
    result.style.display = 'none';
    startBtn.disabled = true;
    startBtn.textContent = 'Processing....';
}


function hideLoading() {
    const loading = document.getElementById('loading');
    const startBtn = document.getElementById('startBtn');

    // Hide loading, enable button
    loading.style.display = 'none';
    startBtn.disabled = false;
    startBtn.textContent = 'Start Process';
}

function showResult(success, data) {
    const result = document.getElementById('result');
    
    if (success) {
        result.className = 'result success';
        result.innerHTML = `
            <h3>✅ Success!</h3>
            <p><strong>Message:</strong> ${data.message}</p>
            <p><strong>Duration:</strong> ${data.duration} seconds</p>
            <p><strong>Processed Items:</strong> ${data.data.processed}</p>
            <p><strong>Completed at:</strong> ${new Date(data.timestamp).toLocaleString()}</p>
        `;
    } else {
        result.className = 'result error';
        result.innerHTML = `
            <h3>❌ Error!</h3>
            <p><strong>Error:</strong> ${data.message}</p>
            <p>Please try again.</p>
        `;
    }
    
    result.style.display = 'block';
}

function updateProgress(percent) {
    const progressBar = document.getElementById('progressBar');
    if (progressBar) {
        progressBar.style.width = percent + '%';
    }
}

function startProcess() {
    // Show loading state
    showLoading();

    // Star the long running operation
    longRunningOperation()
        .then(result => {
            // Success - hide loading and show result
            hideLoading();
            showResult(true, result);
        })
        .catch(error => {
            // Error - hide loading and show error
            hideLoading();
            showResult(false, {message: error.message})
        })
}

// Event listener
document.getElementById('startBtn').addEventListener('click', startProcess);