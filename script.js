const cookiePopup = document.getElementById("cookie-popup");

const acceptButton = document.getElementById("acept-cooki");

const closeButton = document.getElementById("close-cookie");

function hidePopup() {
  cookiePopup.style.display = " ";
}

if (localStorage.getItem("cookieAccepted") === "true") {
  hidePopup();
}

acceptButton.addEventListener("click", function () {
  localStorage.setItem("cookieAccepted", "true");

  hidePopup();
});

closeButton.addEventListener("click", function () {
  hidePopup();
});
