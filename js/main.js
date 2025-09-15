window.addEventListener("scroll", function () {
  var scrollValue = window.scrollY;
  var navbar = this.document.querySelector(".navbar");
  if (scrollValue > 300) {
    navbar.setAttribute(
      "class",
      "navbar navbar-expand-lg navbar-dark bg-primary"
    );
  } else {
    navbar.setAttribute(
      "class",
      "navbar navbar-expand-lg navbar-light bg-danger"
    );
  }
});

var mouse = setInterval(myTimer, 1000);
function myTimer() {
  var d = new Date();
  document.querySelector("#demo").innerHTML = d;
}

function getDate() {
  alert(123);
}
