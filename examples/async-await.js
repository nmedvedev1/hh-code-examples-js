// function getValue() {
//     return 1;
// }

// console.log(getValue())

// const API_URL = 'https://6986ed8f8bacd1d773ec102e.mockapi.io/api/user'

// function loadUser() {
//     fetch(API_URL)
//         .then((result) => {
//             return result.json();
//         })
//         .then((result) => {
//             console.log(result);
//         })
//         .catch((error) => {
//             console.error(error);
//         })

// }

// loadUser()

// const API_URL = 'https://6986ed8f8bacd1d773ec102e.mockapi.io/api/user'

// async function loadUser() {
//     let isLoading = true;
//     try {
//         const result = await fetch(API_URL);
//         const json = await result.json();

//         console.log(json);
//     } catch (error) {
//         console.log(`Ошибка! ${error}`);
//     } finally {
//         isLoading = false;
//     }
// }

// loadUser()