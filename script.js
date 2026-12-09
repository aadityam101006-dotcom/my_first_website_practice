const siteOwner = "Aaditya";
let followers=0;
followers = followers + 15;
let isFollowing = false;
isFollowing = true;
console.log(`Welcome ${siteOwner}! Followers: ${followers}! Yes/No: ${isFollowing}`);
function addNumbers(a, b) {
    return (`The sum of ${a} and ${b} is ${a+b}`);
}
function square(num) {
    return (`The square of ${num} is ${num*num}`);
}
function greet(name) {
    return `Hello ${name}!`;
}
console.log(addNumbers(5,3));
console.log(square(5));
console.log(greet("Dear"));
if (followers===0) {
    console.log("I have no followers!");
}
else if (followers>=1 && followers<=10) {
    console.log("I have few followers!");
}
else {
    console.log("I have many followers!");
}
const cube = (n) => `The cube of ${n} is ${n*n*n}`;
console.log(cube(5));
const fruits = ["apple", "mango"];
console.log("Original" , fruits);
const newl = fruits.push("orange");
console.log("updated " + fruits);
console.log(`Array-length is ${newl}`);
fruits.push("kiwi");
console.log(`the final array is ${fruits}`);
const removed = fruits.pop();
console.log(`the new fruits array is ${fruits}`);
console.log(removed);
const pets = ["cat", "dog"];
console.log(pets.includes("cat"));
console.log(pets.includes("Cat"));
console.log(pets.includes("rabbit"));
const cities = ["delhi", "mumbai", "pune", "nagpur"];
cities.forEach((city, idx) => {
    console.log(`Stop #${idx + 1} is ${city}`);
})
const scores = [10, 20, 30, 40, 50];
const newarray = scores.filter((scor) => scor > 20);
console.log(newarray);
console.log(scores);
const words = ["hello", "everyone", "how"];
const newwords = words.filter((word) => word.length > 5);
const neww = words.map((word) => word.toUpperCase());
console.log(words);
console.log(newwords);
console.log(neww);
const student = {
    firstname: "Aaditya",
    age: 20,
    isEnrolled: true,
    subjects: ["math", "science"],
    greet: function() {
        return (`my name is ${this.firstname}`);
    }
}
console.log(student.firstname);
console.log(student.age);
console.log(student.isEnrolled);
console.log(student.subjects);
console.log(student.greet());

const keyage = "age";
console.log(student[keyage]);

const myHobbies = ["singing", "dancing", "reading"];
const myHobby = myHobbies.push("drinking");
console.log(myHobby);
console.log(myHobbies);
console.log(myHobbies.includes("singing"));
myHobbies.forEach((hobby, idx) => {
    console.log(`my hobbies are #${idx + 1} ${hobby}`);
})
const newarr = myHobbies.map((hobbies) => hobbies.toUpperCase());
const newar = myHobbies.filter((hobbies) => hobbies.length < 8);
console.log(newar);
console.log(newarr);
for (let m=1; m < 6; m++)
{
    console.log(m);
}
let m = 3;
while (m > 0)
{
    console.log(m);
    m--;
}
const myProfile = {
    name: "Aaditya",
    age: 20,
    isLearning: true,
    books: ["science", "cs"],
    greet: function() {
        console.log(`hey! I am ${this.name}`);
    }
}
console.log(myProfile.name);
console.log(myProfile.age);
console.log(myProfile.isLearning);
console.log(myProfile.books[0]);
myProfile.greet();
myProfile.goal = "Webdeveloper";
console.log(myProfile.goal);

const title = document.querySelector("h1");
console.log(title.textContent);
title.textContent = "Hello Everyone!";
title.innerHTML = "Hello <em>Everyone</em>!";

const like_btn = document.querySelector("#follow_btn");
let isFollowingUser = false;
let followerCount = 15;

like_btn.addEventListener("click", () => {
    if (isFollowingUser === false)
    {
        isFollowingUser = true;
        followerCount++;
        like_btn.textContent = `♥ Liked (${followerCount})`;
        like_btn.classList.add("followed");
    }
    else if (isFollowingUser === true)
    {
        isFollowingUser = false;
        followerCount--;
        like_btn.textContent = `♡ Like (${followerCount})`;
        like_btn.classList.remove("followed");
    }
})

const noteform = document.querySelector("#feedbackform");
const noteName = document.querySelector("#cust-name");
const noteMsg = document.querySelector("#cust-msg");
const notelist = document.querySelector("#review-list");

noteform.addEventListener("submit", (event) => {
    event.preventDefault();
    const text = noteName.value.trim();
    if (text === "")
        return;

    const text2 = noteMsg.value.trim();
    if (text2 === "")
    {
        return;
    }
    // const itemCard = document.createElement("div");
    // itemCard.classList.add("review-card");

    // const taskText = document.createElement("p");
    // taskText.textContent = `${text}: ${text2}`;

    // const deleteBtn = document.createElement("button");
    // deleteBtn.textContent = "Delete";
    // deleteBtn.classList.add("delete-btn");

    // deleteBtn.addEventListener("click", () => {
    // itemCard.remove(); 
    // });

    const newReview = {
        id: Date.now(),
        name: text,
        msg: text2,

    }
    reviews.push(newReview);
    saveNotes();
    renderReview(newReview);

    //itemCard.appendChild(taskText);
    //itemCard.appendChild(deleteBtn);
    //notelist.prepend(itemCard);
    noteform.reset();
})

const themeBtn = document.querySelector("#theme-btn");
const cardBox = document.querySelector(".blackbox");

themeBtn.addEventListener("click", () => {
  const isDark = cardBox.classList.toggle("dark-mode");

  if (isDark === true) {
    themeBtn.textContent = "☀️ Light Mode";
    localStorage.setItem("theme", "dark");
  } else {
    themeBtn.textContent = "🌙 Dark Mode";
    localStorage.setItem("theme", "light");
  }
});

const f = ["apple", "mango"];
const asText = JSON.stringify(f); 
localStorage.setItem("myFruits", asText);

const raw = localStorage.getItem("myFruits");
let loadedFruits = [];
if (raw !== null) {
  loadedFruits = JSON.parse(raw); 
}

const savedRaw = localStorage.getItem("noteslist");
let reviews = [];
if (savedRaw !== null) {
  reviews = JSON.parse(savedRaw);
}

function saveNotes() {
  localStorage.setItem("noteslist", JSON.stringify(reviews));
}

function renderReview(noteObj) {
  const box = document.createElement("div");
  const p = document.createElement("p");
  p.textContent = `${noteObj.name}: ${noteObj.msg}`;
  box.classList.add("review-card");

  const del = document.createElement("button");
  del.textContent = "Delete";
  del.addEventListener("click", () => {
    box.remove();
    reviews = reviews.filter((n) => n.id !== noteObj.id); 
    saveNotes();
  });

  del.classList.add("delete-btn");
  
  box.appendChild(p);
  box.appendChild(del);
  notelist.prepend(box);
}

reviews.forEach((n) => renderReview(n));
const savedTheme = localStorage.getItem("theme"); 
if (savedTheme === "dark")
{
    cardBox.classList.add("dark-mode");
    themeBtn.textContent = "☀️ Light Mode";
}
const clockEl = document.querySelector("#live-clock");

function updateClock() {
  clockEl.textContent = new Date().toLocaleTimeString();
}
updateClock();                
setInterval(updateClock, 1000); 

const factBox = document.querySelector("#quote-text");
async function getQuote() {
  try {
    factBox.textContent = "Loading quote...";
    const response = await fetch("https://dummyjson.com/quotes/random");
    if (!response.ok) {  
        throw new Error(`HTTP error: ${response.status}`);                                       
    }

    const data = await response.json();                         
    factBox.textContent = `"${data.quote}"-${data.author}`;                            
  } catch (error) {
    console.error("Failed to fetch:", error);
    factBox.textContent = "Could not load fact. Check internet!";
  }
}
const quoteBtn = document.querySelector("#new-quote-btn");
quoteBtn.addEventListener("click", getQuote)
getQuote();

