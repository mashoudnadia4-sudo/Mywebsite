
/


function getGrade(score) {
  if (score >= 80) return "A";
  if (score >= 70) return "B";
  if (score >= 60) return "C";
  return "F";
}

const scores = [92, 78, 65, 54, 85];


for (let i = 0; i < scores.length; i++) {
  console.log(`Score ${scores[i]} = Grade ${getGrade(scores[i])}`);
}

 
function getAverage(list) {
  let total = 0;
  for (const score of list) {
    total += score;
  }
  return total / list.length;
}
console.log(`Average score: ${getAverage(scores).toFixed(1)}`);



const projects = [
  { title: "Personal Profile Website", description: "A two-page site with dark mode and a contact form.", year: 2026 },
  { title: "Console Calculator", description: "Practice with variables and template literals.", year: 2026 },
  {title: "Sketchbook Gallery", description:"A small gallery page for my drawings.", year:2026}



const currentYear = new Date().getFullYear();
const thisYearProjects = projects.filter((project) => project.year === currentYear);
console.log(`Projects from ${currentYear}:`, thisYearProjects);


const capitalTitles = projects.map((project) => project.title.toUpperCase());
console.log(capitalTitles);




const root = document.documentElement;theme-toggle");

function applyTheme(theme) {
  setAttribute("data-theme", theme);               
  themeButton.textContent = theme === "dark" ? "Light mode" : "Dark mode";
  themeButton.setAttribute("aria-pressed", theme === "dark");
}


const savedTheme = localStorage.getItem("theme");
const computerPrefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
applyTheme(savedTheme || (computerPrefersDark ? "dark" : "light"));


themeButton.addEventListener("click", () => {
  const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
  applyTheme(next);
  localStorage.setItem("theme", next);
});


document.getElementById("year").textContent = currentYear;



const skills = [
  "Drawing and sketching",
  "Reading and research",
  "Problem solving",
  "Communication",
  "Time management",
  "HTML and CSS"
];


const skillsList = document.getElementById("skills");
if (skillsList) {
  for (const skill of skills) {
    const li = document.createElement("li");
    li.textContent = skill;
    skillsList.appendChild(li);
  }
}




const projectsList = document.getElementById("projects");
if (projectsList) {
  projects.forEach((project, index) => {
    const li = document.createElement("li");
    li.className = "project";

    const title = document.createElement("h3");
    title.textContent = project.title;

    const description = document.createElement("p");
    description.textContent = project.description;

    const year = document.createElement("span");
    year.className = "year";
    year.textContent = project.year;

    li.append(title, description, year);

    
    if (index === 0) {
      let likes = 0;
      const likeButton = document.createElement("button");
      likeButton.type = "button";
      likeButton.className = "like-btn";
      likeButton.textContent = "Like · 0";
      likeButton.addEventListener("click", () => {
        likes++;
        likeButton.textContent = `Like · ${likes}`;
      });
      li.appendChild(likeButton);
    }

    projectsList.appendChild(li);
  });
}




const form = document.getElementById("contact-form");
if (form) {
  const nameInput = document.getElementById("name");
  const emailInput = document.getElementById("email");
  const messageInput = document.getElementById("message");
  const counter = document.getElementById("message-count");
  const formStatus = document.getElementById("form-status");

  
  function setError(input, text) {
    document.getElementById(`${input.id}-error`).textContent = text;
    input.classList.toggle("is-invalid", text !== "");
    input.classList.toggle("is-valid", text === "");
  }

 
  messageInput.addEventListener("input", () => {
    counter.textContent = `${messageInput.value.length} / 500 characters`;
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();          
    let valid = true;

    
    if (nameInput.value.trim() === "") {
      setError(nameInput, "Please enter your name.");
      valid = false;
    } else {
      setError(nameInput, "");
    }

    
    if (!emailInput.value.includes("@")) {
      setError(emailInput, "Your email must contain @.");
      valid = false;
    } else {
      setError(emailInput, "");
    }

    
    if (messageInput.value.trim().length < 10) {
      setError(messageInput, "Your message must be at least 10 characters.");
      valid = false;
    } else {
      setError(messageInput, "");
    }

    
    if (valid) {
      formStatus.textContent = `Thank you, ${nameInput.value.trim()}! Your message was sent.`;
      form.reset();
      counter.textContent = "0 / 500 characters";
      for (const input of [nameInput, emailInput, messageInput]) {
        input.classList.remove("is-valid", "is-invalid");
      }
    } else {
      formStatus.textContent = "";
    }
  });
}



const POSTS_URL = "https://jsonplaceholder.typicode.com/posts?_limit=5";

async function loadPosts() {
  const postsBox = document.getElementById("posts");
  if (!postsBox) return;

  
  postsBox.innerHTML = '<p class="posts-message">Loading posts...</p>';

  try {
    
    const response = await fetch(POSTS_URL);

    
    if (!response.ok) {
      throw new Error(`Request failed with status ${response.status}`);
    }

    const posts = await response.json();

    
    postsBox.innerHTML = "";
    for (const post of posts) {
      const card = document.createElement("div");
      card.className = "card";

      const title = document.createElement("h3");
      title.textContent = post.title;

      card.appendChild(title);
      postsBox.appendChild(card);
    }
  } catch (error) {
   
    postsBox.innerHTML = '<p class="posts-message is-error">Sorry, the posts could not be loaded. Please try again later.</p>';
    console.error(error);
  }
}

loadPosts();