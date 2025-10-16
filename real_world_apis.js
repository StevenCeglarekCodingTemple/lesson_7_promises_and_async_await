// // Basic fetch example
// async function fetchData() {
//     try {
//         const response = await fetch('https://api.example.com/data')
//         const data = await response.json();
//         return data;
//     } catch (error) {
//         console.error('Error fetching data:', error);
//     }
// }

async function fetchPokemonData() {
    try {
        const response = await fetch('https://pokeapi.co/api/v2/pokemon/')
        const data = await response.json();
        console.log(data)
        return data;
    } catch (error) {
        console.error('Error fetching data:', error);
    }
}

const getPokemonData = document.getElementById('getPokemon');

getPokemonData.addEventListener('click', fetchPokemonData);

// // Fetch with different responses
// async function fetchDifferentTyes() {
//     try {
//         // JSON response
//         const jsonResponse = await fetch('/api/users');
//         const users = await jsonResponse.json();
        
//         // Text response
//         const textResponse = await fetch('/api/status');
//         const status = await textResponse.text();
        
//         // Blob response (for files)
//         const blobResponse = await fetch('/api/image');
//         const imageBlob = await blobResponse.blob();
        
//         return { users, status, imageBlob };
//     } catch (error) {
//         console.error('Error:', error);
//     }
// }

// async function fetchWithErrorHandling(url) {
//     try {
//         const response = await fetch(url);
        
//         // Check if the response is ok
//         if (!response.ok) {
//             throw new Error(`HTTP error! status: ${response.status}`);
//         }
        
//         const data = await response.json();
//         return data;
//     } catch (error) {
//         if (error.name === 'TypeError') {
//             // Network error
//             console.error('Network error:', error.message);
//         } else {
//             // HTTP error
//             console.error('HTTP error:', error.message);
//         }
//         throw error;
//     }
// }

// // POST request example
// async function createUser(userData) {
//     try {
//         const response = await fetch('/api/users', {
//             method: 'POST',
//             headers: {
//                 'Content-Type': 'application/json',
//             },
//             body: JSON.stringify(userData)
//         });
        
//         if (!response.ok) {
//             throw new Error(`HTTP error! status: ${response.status}`);
//         }
        
//         const newUser = await response.json();
//         return newUser;
//     } catch (error) {
//         console.error('Error creating user:', error);
//         throw error;
//     }
// }

class UserService {
    constructor(baseURL) {
        this.baseURL = baseURL;
    }

    async fetchUsers(){
        try {
            const response = await fetch(`${this.baseURL}/users`);
            if (!response.ok) {
                throw new Error(`Failed to fetch users: ${response.status}`);
            }
            return await response.json();
        } catch(error) {
            console.error('Error fetching users:', error);
            throw error;
        }
    }

    async createUser(userData) {
        try {
            const response = await fetch(`${this.baseURL}/users`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(userData)
            });

            if (!response.ok) {
                throw new Error(`Failed to create user: ${response.status}`);
            }

            return await response.json();
        } catch(error) {
            console.error('Error creating user: ', error);
            throw error;
        }
    }

}

// Usage
const userService = new UserService('https://jsonplaceholder.typicode.com');

async function displayUsers() {
    try {
        const users = await userService.fetchUsers();
        console.log('Users:', users);
    } catch(error) {
        console.error('Failed to display users:', error);
    }
}

const getUsersData = document.getElementById('getUsers');

getUsersData.addEventListener('click', displayUsers);