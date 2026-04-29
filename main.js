const user = { id: 1, name: "Jan" };

// Zamiana obiektu na tekst (do wysłania na serwer)
const jsonString = JSON.stringify(user); 

// Zamiana tekstu na obiekt (po odebraniu z serwera)
const userObj = JSON.parse(jsonString);

console.log(jsonString);
console.log(userObj);

// cw1
const ksiazki = [
    { tytul: "Biografia Małyszka", autor: "Małyszko"},
    { tytul: "Harry Portfel", autor: "Barabosz"},
]

const ksiazkiJsonString = JSON.stringify(ksiazki);
console.log(ksiazkiJsonString);

fetch('https://jsonplaceholder.typicode.com/users/')
.then(response => {
    if (!response.ok) throw new Error("Błąd sieci!");
    return response.json(); // Parsowanie JSON
})
.then(data => console.log("Dane użytkownika:", data))
.catch(error => console.error("Wystąpił błąd:", error));
    
fetch('https://jsonplaceholder.typicode.com/posts', {
    method: 'POST',
    body: JSON.stringify({ title: 'Nowy post', body: 'Treść', userId: 1 }),
    headers: { 'Content-type': 'application/json; charset=UTF-8' }
})
.then(res => res.json())
.then(json => console.log("Utworzono:", json));

// cw3
fetch('https://dog.ceo/api/breeds/image/random')
.then(response => {
    if (!response.ok) throw new Error("Błąd sieci!");
    return response.json();
})
.then(data => console.log("Url zdjecia:", data.message))
.catch(error => console.error("Wystąpił błąd:", error));

// ZADANIE PODSUMOWUJĄCE

function requestUsers() {
    let userList = document.querySelector("#user-list")

    fetch('https://jsonplaceholder.typicode.com/users')
    .then(response => {
        if (!response.ok) throw new Error("Błąd sieci!");
        return response.json(); // Parsowanie JSON
    })
    .then(data => {
        userList.innerHTML = ""

        for (const userData of data) {
           let user = document.createElement("li");
           user.innerHTML = "Imię: " + userData.name + " Email: " + userData.email
           userList.append(user);
        }
    })
    .catch(error => console.error("Wystąpił błąd:", error));
}

const requestUsersButton = document.querySelector("#requestUsersBtt");

requestUsersButton.addEventListener('click', e => requestUsers());