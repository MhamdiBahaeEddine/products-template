// LINKS MARKER
let marker = document.getElementById("marker");
let links = document.querySelectorAll("header a");
let activeLink = document.getElementsByClassName("active-link")[0];

const markerDefault = () => {
  marker.style.left = activeLink.offsetLeft + "px";
  marker.style.width = activeLink.offsetWidth + "px";
};
markerDefault();
links.forEach((item) => {
  item.addEventListener("mousemove", (e) => {
    marker.style.left = e.target.offsetLeft + "px";
    marker.style.width = e.target.offsetWidth + "px";
  });
  item.addEventListener("mouseleave", () => {
    // marker.style.width = "0px";
    markerDefault();
  });
});

// AUTO BACKGROUND IMAGES
let imagesArray = [
  "img1.jpg",
  "img2.jpg",
  "img3.jpg",
  "img4.jpg",
  "img5.jpg",
  "img6.jpg",
];
let backgroundOption = localStorage.getItem("backgroundOption");

if (backgroundOption == null) {
  backgroundOption = "true";
} else if (backgroundOption == "false") {
  document.getElementsByClassName("landing-page")[0].style.backgroundImage =
    localStorage.getItem("background");
}

setInterval(() => {
  if (backgroundOption == "true") {
    document.getElementsByClassName("landing-page")[0].style.backgroundImage =
      'url("Images/Background/' +
      imagesArray[Math.floor(Math.random() * imagesArray.length)] +
      '")';
  }
}, 8000);

// SETTINGS
let settingIcon = document.getElementById("settingIcon");
let settingIconChild = document.getElementsByClassName("fa-gear")[0];
let settingsBar = document.getElementsByClassName("settings-bar")[0];

settingIcon.addEventListener("click", () => {
  settingsBar.classList.toggle("left0");
});
settingIcon.addEventListener("mousemove", () => {
  settingIconChild.classList.add("fa-spin");
  settingIconChild.style.fontSize = "24px";
});
settingIcon.addEventListener("mouseleave", () => {
  settingIconChild.classList.remove("fa-spin");
  settingIconChild.style.fontSize = "20px";
});
//COLORS
let colors = [
  "rgb(255, 0, 43)",
  "rgb(255, 149, 0)",
  "rgb(246, 255, 0)",
  "rgb(111, 255, 0)",
  "rgb(0, 255, 217)",
  "rgb(0, 170, 255)",
  "rgb(255, 0, 225)",
  "rgb(195, 0, 255)",
];
let colorsArray = Array.from(document.getElementsByClassName("colors"));
let i = 0;
let storageColor = localStorage.getItem("color");

if (storageColor !== null) {
  document.documentElement.style.setProperty("--main--color", storageColor);
}

colorsArray.forEach((item) => {
  item.style.backgroundColor = colors[i];
  i++;
  if (storageColor == item.style.backgroundColor) {
    item.classList.add("active");
  }

  item.addEventListener("click", () => {
    document.documentElement.style.setProperty(
      "--main--color",
      item.style.backgroundColor
    );
    item.parentElement.querySelectorAll(".active").forEach((element) => {
      element.classList.remove("active");
    });
    item.classList.add("active");
    localStorage.setItem("color", item.style.backgroundColor);
  });
});
// RANDOM BACKGROUND
let randomBackground = document.querySelectorAll(".yes-no");

const activeBackgroundDiv = (d1, d2) => {
  d1.classList.remove("active-random-button");
  d2.classList.add("active-random-button");
};

if (backgroundOption == "false") {
  activeBackgroundDiv(yes, no);
}
randomBackground.forEach((item) => {
  item.addEventListener("click", () => {
    if (item.id == "yes") {
      activeBackgroundDiv(no, yes);

      backgroundOption = "true";
      localStorage.setItem("backgroundOption", "true");
    } else {
      activeBackgroundDiv(yes, no);

      backgroundOption = "false";
      localStorage.setItem("backgroundOption", "false");
      localStorage.setItem(
        "background",
        document.getElementsByClassName("landing-page")[0].style.backgroundImage
      );
    }
  });
});

// PRODUCT MARKER
let marker2 = document.getElementById("marker2");
let cardsOptions = document.querySelectorAll(".card-option");
let activeCardOption = document.getElementsByClassName("active-card-option")[0];

let productCards = document.getElementsByClassName("product-cards")[0];
let cards = document.querySelectorAll(".cards");

marker2.style.left = activeCardOption.offsetLeft + "px";
marker2.style.width = activeCardOption.offsetWidth + "px";

cardsOptions.forEach((item) => {
  item.addEventListener("click", (e) => {
    item.parentElement
      .querySelectorAll(".active-card-option")
      .forEach((element) => {
        element.classList.remove("active-card-option");
      });

      if(localStorage.getItem('color') != "rgb(246, 255, 0)" && localStorage.getItem('color') != "rgb(111, 255, 0)" && localStorage.getItem('color') !="rgb(0, 255, 217)"){
        item.classList.add("active-card-option");
      }

    let optionIndex = Array.from(cardsOptions).indexOf(item);

    if (optionIndex == 0) {
      marker2.classList.remove("marker-border-left");
      marker2.classList.add("marker-border-right");
    } else if (optionIndex == cardsOptions.length - 1) {
      marker2.classList.remove("marker-border-right");
      marker2.classList.add("marker-border-left");
    } else {
      marker2.classList.add("marker-border-left", "marker-border-right");
    }

    marker2.style.left = e.target.offsetLeft + "px";
    marker2.style.width = e.target.offsetWidth + "px";

    // PRODUCT DISPLAY

    if (item.id != "all") {
      cards.forEach((card) => {
        if (card.classList.contains(item.id)) {
          card.style.display = "block";
        } else {
          card.style.display = "none";
        }
      });
    } else {
      cards.forEach((card) => {
        card.style.display = "block";
      });
    }
  });
});
