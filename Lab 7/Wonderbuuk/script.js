// 4. Automatic Slideshow
const slides = [
  {
    img: "https://img.magnific.com/free-photo/vintage-landscape-photo_23-2149728832.jpg?semt=ais_hybrid&w=740&q=80",
    caption: "Sunny Coastlines & Calm Waters",
  },
  {
    img: "https://t4.ftcdn.net/jpg/09/48/32/35/360_F_948323580_tkK8I78UITE5BRpjsGI3lQ1Aul1k3PWL.jpg",
    caption: "Misty Mountain Trails",
  },
  {
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQIvjry8kQ9_aPpwbIYtH_WI6AscKeV1LwZ9qF22vhDR8F-4ubSKmhOfvA&s=10",
    caption: "Historic City Streets",
  },
];

let slideIndex = 0;

// Change slide every 3 seconds
setInterval(function () {
  slideIndex = (slideIndex + 1) % slides.length;
  document.getElementById("slide-img").src = slides[slideIndex].img;
  document.getElementById("slide-caption").textContent =
    slides[slideIndex].caption;
}, 3000);

// 6. Progress Bar
let currentProgress = 70;

function updateProgress() {
  if (currentProgress < 100) {
    currentProgress += 10;
  } else {
    currentProgress = 20; // Reset after reaching 100%
  }

  const bar = document.getElementById("progress-bar");
  bar.style.width = currentProgress + "%";
  bar.textContent = currentProgress + "%";
}

// 7. Collapsible Section
function toggleFaq() {
  const panel = document.getElementById("faq-content");
  if (panel.style.display === "block") {
    panel.style.display = "none";
  } else {
    panel.style.display = "block";
  }
}

// 2. Form on Image submission message
function handleSignup(event) {
  event.preventDefault(); // Prevents page reload
  const name = document.getElementById("name").value;
  document.getElementById("form-msg").textContent =
    "Thanks for signing up, " + name + "!";
  event.target.reset();
}
