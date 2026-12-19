function showMessage(){
 alert("Welcome to my Network Topology Website!");
}
function changeMode(){
   document.body.classList.toggle("dark-mode");
}

function welcomeUser() {
    let name = prompt("What is your name?");

    if (name) {
        document.getElementById("welcome").innerHTML =
        "Welcome to my website, " + name + "!";
    }
}


function showTime() {
    let time = new Date();

    document.getElementById("clock").innerHTML =
        time.toLocaleTimeString();
}

setInterval(showTime, 1000);

showTime();

function scrollToTop() {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}

function searchWebsite() {
    let search = document.getElementById("searchInput").value.toLowerCase();

    let sections = document.querySelectorAll(".searchable");

    let found = false;

    sections.forEach(function(section) {
        if (section.innerText.toLowerCase().includes(search) && search !== "") {
            section.scrollIntoView({ behavior: "smooth" });
            found = true;
        }
    });

    if (!found) {
        document.getElementById("searchResult").innerHTML =
        "No information found!";
    } else {
        document.getElementById("searchResult").innerHTML =
        "Information found!";
    }
}
window.onscroll = function() {
    let scrollTop = document.documentElement.scrollTop;
    let scrollHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;

    let progress = (scrollTop / scrollHeight) * 100;

    document.getElementById("progressBar").style.width = progress + "%";
};
let today = new Date();

document.getElementById("todayDate").innerHTML =
"Today's Date: " + today.toDateString();
let visits = localStorage.getItem("visits");

if (visits === null) {
    visits = 1;
} else {
    visits = Number(visits) + 1;
}

localStorage.setItem("visits", visits);

document.getElementById("visitCount").innerHTML =
"Page Visits: " + visits;

document.getElementById("year").textContent = new Date().getFullYear();