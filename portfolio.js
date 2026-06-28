// ===============================
// LOADER
// ===============================

const loader = document.getElementById("loader");

if(loader){

window.addEventListener("load",()=>{

setTimeout(()=>{

loader.style.opacity="0";
loader.style.visibility="hidden";

},1200);

});

}
// ===============================
// TYPING EFFECT
// ===============================

const words = [
    "Frontend Developer",
    "JavaScript Developer",
    "UI Designer",
    "Freelancer",
    "Problem Solver"
];

let wordIndex = 0;
let letterIndex = 0;
let deleting = false;

const typing = document.getElementById("typing");

function typeEffect() {

    const currentWord = words[wordIndex];

    if (!deleting) {

        typing.textContent = currentWord.substring(0, letterIndex++);

        if (letterIndex > currentWord.length) {
            deleting = true;
            setTimeout(typeEffect, 1500);
            return;
        }

    } else {

}
        typing.textContent = currentWord.substring(0, letterIndex--);

        if (letterIndex < 0) {
            deleting = false;
            wordIndex++;

            if (wordIndex >= words.length)
                wordIndex = 0;
        }
    }

    setTimeout(typeEffect, deleting ? 60 : 100);



typeEffect();


// ===============================
// STICKY HEADER
// ===============================

const header = document.querySelector("header");

window.addEventListener("scroll", () => {

    if (window.scrollY > 60) {

        header.style.background = "rgba(5,15,30,.95)";
        header.style.boxShadow = "0 10px 30px rgba(0,0,0,.3)";

    } else {

        header.style.background = "rgba(0,0,0,.25)";
        header.style.boxShadow = "none";

    }

});


// ===============================
// SCROLL PROGRESS BAR
// ===============================

const progressBar = document.getElementById("progress-bar");

window.addEventListener("scroll", () => {

    const totalHeight =
        document.documentElement.scrollHeight - window.innerHeight;

    const progress =
        (window.pageYOffset / totalHeight) * 100;

    progressBar.style.width = progress + "%";

});


// ===============================
// SMOOTH NAVIGATION
// ===============================
document.querySelectorAll('nav a[href^="#"]').forEach(link=>{

link.addEventListener("click",function(e){

e.preventDefault();

const target=document.querySelector(this.getAttribute("href"));

if(target){

target.scrollIntoView({

behavior:"smooth"

});

}

});

});


// ===============================
// MOBILE MENU
// ===============================
const menu = document.querySelector(".menu");
const nav = document.getElementById("navbar");

if(menu && nav){

menu.addEventListener("click",()=>{

nav.classList.toggle("show");

});

}


// ===============================
// ACTIVE NAV LINK
// ===============================

const sections = document.querySelectorAll("section");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 150;

        if (scrollY >= sectionTop) {

            current = section.getAttribute("id");

        }

    });

    document.querySelectorAll("nav a").forEach(link => {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + current) {

            link.classList.add("active");

        }

    });

});


// ===============================
// SIMPLE SCROLL REVEAL
// ===============================

const observer = new IntersectionObserver(entries => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.classList.add("show");

        }

    });

}, {

    threshold: .2

});

document.querySelectorAll("section").forEach(section => {

    section.classList.add("hidden");

    observer.observe(section);

});


// ===============================
// CONSOLE MESSAGE
// ===============================

console.log(
"%cPortfolio Developed by Gerard Martial",
"color:#00bfff;font-size:18px;font-weight:bold;"
);


// =====================
// SKILL BAR ANIMATION
// =====================

const skillBars = document.querySelectorAll(".progress-bar");

const skillObserver = new IntersectionObserver((entries)=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.style.width =
entry.target.dataset.width;

}

});

},{
threshold:0.5
});

skillBars.forEach(bar=>{

skillObserver.observe(bar);

});
emailjs.init("nhECHdaOKhE5Yf5Id");

const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function(e) {

    e.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const subject = document.getElementById("subject").value.trim();
    const message = document.getElementById("message").value.trim();

    if(name === "" || email === "" || subject === "" || message === ""){
        alert("Please fill in all fields.");
        return;
    }

    emailjs.send(
        "service_l1hs829",
        "template_j9yblsj",
        {
            from_name: name,
            from_email: email,
            subject: subject,
            message: message
        }
    )
    .then(function() {

        alert("✅ Message sent successfully!");

        contactForm.reset();

    })
    .catch(function(error) {

        console.log(error);

        alert("❌ Failed to send message.");// ===============================
// LOADER
// ===============================

const loader = document.getElementById("loader");

if (loader) {
    window.addEventListener("load", () => {
        setTimeout(() => {
            loader.style.opacity = "0";
            loader.style.visibility = "hidden";
        }, 1200);
    });
}

// ===============================
// TYPING EFFECT
// ===============================

const words = [
    "Frontend Developer",
    "JavaScript Developer",
    "UI Designer",
    "Freelancer",
    "Problem Solver"
];

let wordIndex = 0;
let letterIndex = 0;
let deleting = false;

const typing = document.getElementById("typing");

function typeEffect() {

    if (!typing) return;

    const currentWord = words[wordIndex];

    if (!deleting) {

        typing.textContent = currentWord.substring(0, letterIndex++);
        
        if (letterIndex > currentWord.length) {
            deleting = true;
            setTimeout(typeEffect, 1500);
            return;
        }

    } else {

        typing.textContent = currentWord.substring(0, letterIndex--);

        if (letterIndex < 0) {
            deleting = false;
            wordIndex++;

            if (wordIndex >= words.length) {
                wordIndex = 0;
            }
        }

    }

    setTimeout(typeEffect, deleting ? 60 : 100);

}

typeEffect();

// ===============================
// STICKY HEADER
// ===============================

const header = document.querySelector("header");

if (header) {

    window.addEventListener("scroll", () => {

        if (window.scrollY > 60) {

            header.style.background = "rgba(5,15,30,.95)";
            header.style.boxShadow = "0 10px 30px rgba(0,0,0,.3)";

        } else {

            header.style.background = "rgba(0,0,0,.25)";
            header.style.boxShadow = "none";

        }

    });

}

// ===============================
// SCROLL PROGRESS BAR
// ===============================

const progressBar = document.getElementById("progress-bar");

if (progressBar) {

    window.addEventListener("scroll", () => {

        const totalHeight =
            document.documentElement.scrollHeight - window.innerHeight;

        const progress =
            (window.pageYOffset / totalHeight) * 100;

        progressBar.style.width = progress + "%";

    });

}

// ===============================
// SMOOTH NAVIGATION
// ===============================

document.querySelectorAll('nav a[href^="#"]').forEach(link => {

    link.addEventListener("click", function (e) {

        e.preventDefault();

        const target = document.querySelector(this.getAttribute("href"));

        if (target) {

            target.scrollIntoView({
                behavior: "smooth"
            });

        }

    });

});

// ===============================
// MOBILE MENU
// ===============================

const menu = document.querySelector(".menu");
const nav = document.getElementById("navbar");

if (menu && nav) {
    menu.addEventListener("click", () => {
        nav.classList.toggle("show");
    });
}
// ===============================
// ACTIVE NAV LINK
// ===============================

const sections = document.querySelectorAll("section");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 150;

        if (window.scrollY >= sectionTop) {
            current = section.getAttribute("id");
        }

    });

    document.querySelectorAll("nav a").forEach(link => {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + current) {
            link.classList.add("active");
        }

    });

});

// ===============================
// SCROLL REVEAL
// ===============================

const observer = new IntersectionObserver(entries => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {
            entry.target.classList.add("show");
        }

    });

}, {
    threshold: 0.2
});

document.querySelectorAll("section").forEach(section => {

    section.classList.add("hidden");
    observer.observe(section);

});

// ===============================
// SKILL BAR
// ===============================

const skillBars = document.querySelectorAll(".progress-bar");

const skillObserver = new IntersectionObserver(entries => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.style.width =
                entry.target.dataset.width;

        }

    });

}, {
    threshold: 0.5
});

skillBars.forEach(bar => {

    skillObserver.observe(bar);

});

// ===============================
// EMAILJS
// ===============================

emailjs.init("nhECHdaOKhE5Yf5Id");

const contactForm = document.getElementById("contactForm");

if (contactForm) {

    contactForm.addEventListener("submit", function (e) {

        e.preventDefault();

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const subject = document.getElementById("subject").value.trim();
        const message = document.getElementById("message").value.trim();

        if (
            name === "" ||
            email === "" ||
            subject === "" ||
            message === ""
        ) {
            alert("Please fill in all fields.");
            return;
        }

        emailjs.send(
            "service_l1hs829",
            "template_j9yblsj",
            {
                from_name: name,
                from_email: email,
                subject: subject,
                message: message
            }
        )

        .then(() => {

            alert("✅ Message sent successfully!");

            contactForm.reset();

        })

        .catch((error) => {

            console.error(error);

            alert("❌ Failed to send message.");

        });

    });

}

// ===============================
// CONSOLE MESSAGE
// ===============================

console.log(
    "%cPortfolio Developed by Umar Uthman",
    "color:#00bfff;font-size:18px;font-weight:bold;"
);

    });

});