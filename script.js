// This code runs line by line, blocking each step
// console.log("Step 1");
// console.log("Step 2");
// console.log("Step 3");
// Output: Step 1, Step 2, Step 3

// This code starts operations but doesn't wait
// console.log("Step 1");
// setTimeout(() => console.log("Step 2"), 1000);
// console.log("Step 3");
// Output: Step 1, Step 3, Step 2 (after 1 second)

// Simple callback example
// function greetUser(name, callback) {
//     console.log(`Hello, ${name}!`);
//     callback(); // Execute the callback function
// }

// function sayGoodbye() {
//     console.log("Goodbye!");
// }

// greetUser("Alice", sayGoodbye);
// Output: Hello, Alice!
//         Goodbye!

// // Creating a Promise
// const myPromise = new Promise((resolve, reject) => {
//     // Simulate an asynchronous operation
//     setTimeout(() => {
//         const success = Math.random() > 0.5;
//         if (success) {
//             resolve("Operation successful!");
//         } else {
//             reject("Operation failed!");
//         }
//     }, 1000);
// });

// // Consuming a Promise
// myPromise
//     .then(result => {
//         console.log("Success:", result);
//     })
//     .catch(error => {
//         console.error("Error:", error);
//     })
//     .finally(() => {
//         console.log("Promise completed");
//     });


// // Promise chaining example
// fetchUserData()
// .then(user => {
//     console.log("User fetched:", user);
//     return fetchUserProfile(user.id); // Return a new Promise
// })
// .then(profile => {
//     console.log("Profile fetched:", profile);
//     return fetchUserSettings(user.id);
// })
// .then(settings => {
//     console.log("Settings fetched:", settings);
//     return { user, profile, settings };
// })
// .catch(error => {
//     console.error("Error in chain:", error);
// });


// // Before: Callback hell
// getUserData(userId, function(user) {
//     getProfileData(user.id, function(profile) {
//         getSettingsData(user.id, function(settings) {
//             displayUserDashboard(user, profile, settings);
//         });
//     });
// });

// // // After: Promise chain
// // getUserData(userId)
// //     .then(user => getProfileData(user.id))
// //     .then(profile => getSettingsData(profile.userId))
// //     .then(settings => displayUserDashboard(user, profile, settings))
// //     .catch(error => console.error("Error:", error));

// // Using async/await
// async function fetchUserData() {
//     try {
//         const user = await fetchUser();
//         const profile = await fetchUserProfile(user.id);
//         const settings = await fetchUserSettings(user.id);
        
//         return { user, profile, settings };
//     } catch (error) {
//         console.error("Error fetching user data:", error);
//         throw error;
//     }
// }

// // Promise chaining example
// fetchUserData()
// .then(user => {
//     console.log("User fetched:", user);
//     return fetchUserProfile(user.id); // Return a new Promise
// })
// .then(profile => {
//     console.log("Profile fetched:", profile);
//     return fetchUserSettings(user.id);
// })
// .then(settings => {
//     console.log("Settings fetched:", settings);
//     return { user, profile, settings };
// })
// .catch(error => {
//     console.error("Error in chain:", error);
// });

// // Promise chain version
// function fetchUserData() {
//     return fetchUser()
//         .then(user => {
//             console.log("User fetched:", user);
//             return fetchUserProfile(user.id);
//         })
//         .then(profile => {
//             console.log("Profile fetched:", profile);
//             return fetchUserSettings(user.id);
//         })
//         .then(settings => {
//             console.log("Settings fetched:", settings);
//             return { user, profile, settings };
//         })
//         .catch(error => {
//             console.error("Error:", error);
//             throw error;
//         });
// }

// // Async/await version
// async function fetchUserData() {
//     try {
//         const user = await fetchUser();
//         console.log("User fetched:", user);
        
//         const profile = await fetchUserProfile(user.id);
//         console.log("Profile fetched:", profile);
        
//         const settings = await fetchUserSettings(user.id);
//         console.log("Settings fetched:", settings);
        
//         return { user, profile, settings };
//     } catch (error) {
//         console.error("Error:", error);
//         throw error;
//     }
// }

// setTimeout example
const timeoutId = setTimeout(() => {
    console.log("This runs after 3 seconds");
}, 3000);

// setInterval example
const intervalId = setInterval(() => {
    console.log("This runs every 2 seconds");
}, 2000);

// Cleanup after 10 seconds
setTimeout(() => {
    clearInterval(intervalId);
    console.log("Interval stopped");
}, 10000);