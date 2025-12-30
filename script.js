// ---------- DATA ----------
const foods = {
  rice: {
    overview: "Rice is one of the most important staple foods in the world.",
    history: "Rice has been cultivated for more than 7000 years in Asia.",
    source: "Rice comes from the plant Oryza sativa grown in paddies.",
    making: "Rice is harvested, dried, milled, and cooked by boiling.",
    uses: "Used in meals, flour, sweets, and beverages.",
    nutrition: "Mainly carbohydrates with small protein content.",
    advantages: "Easy to digest and gluten-free.",
    disadvantages: "Excess intake may increase blood sugar.",
    facts: "Rice feeds more than half of the world population.",
    youtube: [
      "https://www.youtube.com/embed/7nJ9J6ZPq6k"
    ]
  }
};

// ---------- ELEMENTS ----------
const input = document.getElementById("foodInput");
const btn = document.getElementById("searchBtn");
const loader = document.getElementById("loader");
const content = document.getElementById("content");

// ---------- EVENTS ----------
btn.addEventListener("click", searchFood);
const searchBtn = document.getElementById("searchBtn");
const foodInput = document.getElementById("foodInput");
const foodTitle = document.getElementById("foodTitle");

searchBtn.addEventListener("click", () => {
  const foodName = foodInput.value.trim();

  if (!foodName) {
    alert("Please enter a food name");
    return;
  }

  // Set the header text to user-entered food name
  foodTitle.textContent = foodName;

  // Show content section (if hidden)
  document.getElementById("content").style.display = "block";
});

// ---------- FUNCTIONS ----------
function searchFood(){
  const name = input.value.toLowerCase().trim();
  if(name === ""){
    alert("Enter food name");
    return;
  }

  content.style.display = "none";
  loader.style.display = "block";

  setTimeout(function(){
    loader.style.display = "none";
    showFood(name);
  }, 1000);
}

function showFood(name){
  const f = foods[name] || createGenericFood(name);
  content.innerHTML = "";

  const img = document.createElement("img");
  img.className = "food-img";
  img.src = "https://images.unsplash.com/featured/?" + name + ",food";
  img.onerror = function(){
    img.remove();
  };
  content.appendChild(img);

  addSection(name.toUpperCase(), aiText(name));
  addSection("History & Origin", f.history);
  addSection("Source Description", f.source);
  addSection("Making / Processing", f.making);

  addWatchButton(name);

  addSection("Uses", f.uses);
  addSection("Nutritional Value", f.nutrition);
  addSection("Advantages", f.advantages);
  addSection("Disadvantages", f.disadvantages);
  addSection("Interesting Facts", f.facts);

  // ✅ THIS WAS MISSING
  addMoreDetailsButton(name);

  content.style.display = "block";
  setTimeout(revealSections, 100);
  setTimeout(revealSections, 150);
    

}


function pick(arr){
  return arr[Math.floor(Math.random() * arr.length)];
}

function createGenericFood(name){
  const historyList = [
    name + " has been consumed by humans for centuries across different regions.",
    "Historical records show that " + name + " played an important role in early diets.",
    name + " became popular as food due to its availability and adaptability."
  ];

  const sourceList = [
    name + " is obtained from natural agricultural or biological sources.",
    "The source of " + name + " depends on climate, soil, and cultivation methods.",
    name + " originates from natural environments suitable for its growth."
  ];

  const makingList = [
    name + " is prepared using traditional techniques passed through generations.",
    "The preparation of " + name + " involves cleaning, processing, and cooking.",
    name + " undergoes several steps before it becomes suitable for consumption."
  ];

  const usesList = [
    name + " is commonly used in daily meals and traditional dishes.",
    "People use " + name + " in various recipes depending on culture and taste.",
    name + " serves as a key ingredient in many cuisines worldwide."
  ];

  const nutritionList = [
    name + " provides essential nutrients required for energy and health.",
    "The nutritional value of " + name + " depends on its type and preparation.",
    name + " contributes carbohydrates, vitamins, or minerals to the diet."
  ];

  const advantagesList = [
    "Moderate consumption of " + name + " supports a balanced diet.",
    name + " is valued for its digestibility and nutritional contribution.",
    name + " helps meet daily energy requirements."
  ];

  const disadvantagesList = [
    "Excessive intake of " + name + " may lead to health issues.",
    name + " should be consumed in moderation for best health benefits.",
    "Overconsumption of " + name + " can affect dietary balance."
  ];

  const factsList = [
    name + " is widely used across many countries.",
    "Different cultures have unique ways of preparing " + name + ".",
    name + " plays a role in global food systems."
  ];

  return {
    history: pick(historyList),
    source: pick(sourceList),
    making: pick(makingList),
    uses: pick(usesList),
    nutrition: pick(nutritionList),
    advantages: pick(advantagesList),
    disadvantages: pick(disadvantagesList),
    facts: pick(factsList)
  };
}


function addSection(title, text){
  const div = document.createElement("div");
  div.className = "section";

  const h2 = document.createElement("h2");
  h2.textContent = title;

  const p = document.createElement("p");
  p.textContent = text;

  div.appendChild(h2);
  div.appendChild(p);
  content.appendChild(div);
}

function addWatchButton(foodName){
  const div = document.createElement("div");
  div.className = "section";

  const h2 = document.createElement("h2");
  h2.textContent = "Making Process Video";
  div.appendChild(h2);

  const btn = document.createElement("button");
  btn.textContent = "▶ Watch on YouTube";
  btn.style.padding = "12px 20px";
  btn.style.fontSize = "16px";
  btn.style.background = "#ff0000";
  btn.style.color = "#fff";
  btn.style.border = "none";
  btn.style.cursor = "pointer";

  btn.onclick = function(){
    watchOnYouTube(foodName);
  };

  div.appendChild(btn);
  content.appendChild(div);
}

function aiText(food){
  return food + " is a widely consumed food with cultural and nutritional importance. "
       + "It has been prepared in many ways across regions and remains essential in daily diets.";
}
function watchOnYouTube(foodName){
  const query = "how to make " + foodName;
  const url =
    "https://www.youtube.com/results?search_query=" +
    encodeURIComponent(query) +
    "&autoplay=1";

  window.open(url, "_blank");
}
function openWikipedia(foodName){
  const url =
    "https://en.wikipedia.org/wiki/" +
    encodeURIComponent(foodName);

  window.open(url, "_blank");
}
function addMoreDetailsButton(foodName){
  const div = document.createElement("div");
  div.className = "section";

  const btn = document.createElement("button");
  btn.textContent = "📘 Click for more details about " + foodName;
  btn.style.padding = "12px 20px";
  btn.style.fontSize = "16px";
  btn.style.background = "#555";
  btn.style.color = "#fff";
  btn.style.border = "none";
  btn.style.cursor = "pointer";

  btn.onclick = function(){
    openWikipedia(foodName);
  };

  div.appendChild(btn);
  content.appendChild(div);
}
addMoreDetailsButton(name);

function revealSections(){
  const sections = document.querySelectorAll(".section");
  const trigger = window.innerHeight * 0.9;

  sections.forEach(sec => {
    const top = sec.getBoundingClientRect().top;
    if(top < trigger){
      sec.classList.add("visible");
    }
  });
}

window.addEventListener("scroll", revealSections);
