// 1. Fetch user data (simulates API call)
function fetchUser(id) {
    return new Promise((resolve, reject) => {
        console.log(`Fetching user ${id}....`);
        setTimeout(() => {
            const users = {
                1: { id: 1, name: 'Jeff', email: 'jeff@example.com'},
                2: { id: 2, name: 'Mary', email: 'mary@example.com'},
                3: { id: 3, name: 'Frank', email: 'frank@example.com'},
            }

            if (users[id]) {
                resolve(users[id]);
            } else {
                reject(new Error(`User ${id} not found`))
            }
        }, 1000) // 1 second delay
    })
}

// 2. Process User Data
function processUserData(user) {
    return new Promise((resolve, reject) => {
        console.log(`Processing data for ${user.name}...`);
        setTimeout(() => {
            // Simulate processing
            const processedUser = {
                ...user,
                processedAt: new Date().toISOString(),
                status: 'processed',
                displayName: user.name.toUpperCase()
            };
            resolve(processedUser);
        }, 500) // .5 second delay
    });
}

// 3. Save user data
function saveUserData(processedUser) {
    return new Promise((resolve, reject) => {
        console.log(`Saving data for ${processedUser.displayName}...`);
        setTimeout(() => {
            // Simulate Save operation
            const savedUser = {
                ...processedUser,
                savedAt: new Date().toISOString(),
                id: Math.floor(Math.random() * 10000)
            };
            resolve(savedUser);
        }, 800) // .8 second delay
    });
}


function sendNotification(user) {
    return new Promise((resolve) => {
        setTimeout(() => {
            console.log(`📧 Email sent to ${user.email}`);
            resolve({ ...user, notified: true });
        }, 300);
    });
}

function processUserPipeline(userId) {
    const output = document.getElementById('output');

    // Clear previous output
    output.innerHTML = '<p>Starting data processing pipeline...</p>';

    fetchUser(userId)
        .then(user => {
            output.innerHTML += `<p class="success">✓ Fetched user: ${user.name}</p>`;
            return processUserData(user);
        })
        .then(processedUser => {
            output.innerHTML += `<p class="success">✓ Processed data: ${processedUser.displayName}</p>`;
            return saveUserData(processedUser);
        })
        .then(savedUser => {
            output.innerHTML += `<p class="success">✓ Saved user with ID: ${savedUser.id}</p>`;
            output.innerHTML += `<p class="success">🎉 Pipeline completed successfully!</p>`;
            return sendNotification(savedUser);
        })
        .then(user => {
            output.innerHTML += `<p class="success">📧 Email sent to ${user.email}</p>`;
        })
        .catch(error => {
            output.innerHTML += `<p class="error">❌ Error: ${error.message}</p>`;
        });
}

// Event listener
document.getElementById('startProcess').addEventListener('click', () => {
    const userId = Math.floor(Math.random() * 5) + 1; // Random user ID 1-3
    processUserPipeline(userId);
});