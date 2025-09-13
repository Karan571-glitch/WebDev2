"use strict";

// sample data - expanded Star Wars characters with varied ages
const users = [
  { id: 1, name: "Luke Skywalker", age: 23 },
  { id: 2, name: "Darth Vader", age: 45 },
  { id: 3, name: "Princess Leia", age: 23 },
  { id: 4, name: "Obi-Wan Kenobi", age: 57 },
  { id: 5, name: "Yoda", age: 900 },
  { id: 6, name: "Han Solo", age: 32 },
  { id: 7, name: "Chewbacca", age: 234 },
  { id: 8, name: "R2-D2", age: 33 },
  { id: 9, name: "C-3PO", age: 112 },
  { id: 10, name: "Padmé Amidala", age: 27 },
];

// broken test data for exercise 6

// 1. Print out the names of each character in the console, then render them in the HTML list with id "names-list"
for (let i = 0; i < users.length; i++) {
  console.log(users[i].name);
}
const list0 = document.getElementById("names-list");

for (let i = 0; i < users.length; i++) {
  const character = users[i]; 
  const li = document.createElement("li"); 
  li.textContent = character.name; 
  list0.appendChild(li); 
}
// 2. Print out the names of characters whose age is less than 40 in the console, then render them in the HTML list with id "young-characters-list"
const list1 = document.getElementById("young-characters-list");

for (let i = 0; i < users.length; i++) {
  const character = users[i];
  if (character.age < 40) {
    console.log(character.name);
    const li = document.createElement("li");
    li.textContent = character.name;
    list1.appendChild(li);
  }
}
// 3. Create a reusable function that takes any array and uses logic to render a list of character names in the HTML. Use this function to populate the list with id "function-list"
function Show_User_List(array, listId) {
    const list3 = document.getElementById(listId);
      for (let i = 0; i < array.length; i++) {
        const character = array[i];
        if (character.name) {
            const li = document.createElement("li");
            li.textContent = character.name;
            list3.appendChild(li);
        }
    }
}

Show_User_List(users, "function-list");


// 4. Create a function that takes an array and an age threshold parameter. The function should only display characters whose age is below the given number. Render results in the list with id "age-filter-list"
function show_charactersByAge(array, age_limit, listId) {
    const list4 = document.getElementById(listId);

    for (let i = 0; i < array.length; i++) {
        const character = array[i];
        if (character.name && character.age < age_limit) {
            const li = document.createElement("li");
            li.textContent = character.name;
            list4.appendChild(li);
        }
    }
}
show_charactersByAge(users, 40, "age-filter-list");

// 5. Add error handling to your functions that will log an error message using console.error() if any object doesn't have a "name" property. Display any error messages in the div with id "error-messages"
function Render_errorMessage(array, listId) {
  const list_error = document.getElementById(listId);

  for (let i = 0; i < array.length; i++) {
    const character = array[i];
    console.log(character.name);
      const li = document.createElement("li");
      li.textContent = character.name;
      list_error.appendChild(li);

    if (!character.name) {
      console.error("Name is missing for character with id:", character.id);
      const paragraph = document.createElement("p");
      paragraph.textContent = `Error: name is missing for character with id ${character.id}`;
      list_error.appendChild(paragraph);
    } 
  }
}
Render_errorMessage(users, "error-handling-list")
// 6. Test your error handling by creating a second array that's intentionally broken (missing name properties) and passing it to your functions. Verify that your error handling works correctly and displays errors in the div with id "broken-array-errors"

const characters = [
  { id: 1, age: 23 },
  { id: 2, age: 45 },
  { id: 3, age: 23 },
  { id: 4, name: "Obi-Wan Kenobi", age: 57 },
  { id: 5, name: "Yoda", age: 900 },
  { id: 6, age: 32 },
  { id: 7, name: "Chewbacca", age: 234 },
  { id: 8, name: "R2-D2", age: 33 },
  { id: 9, age: 112 },
  { id: 10, name: "Padmé Amidala", age: 27 },
];
Render_errorMessage(characters, "broken-array-errors")