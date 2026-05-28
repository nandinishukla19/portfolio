// ================= LOADER =================

window.addEventListener(
    "load",
    ()=>{

        const loader =
        document.getElementById(
            "loader"
        );

        if(loader){

            loader.style.opacity =
            "0";

            loader.style.visibility =
            "hidden";

            setTimeout(()=>{

                loader.style.display =
                "none";

            },500);
        }
    }
);


// ================= AOS =================

AOS.init({

    duration:1000,

    once:true
});


// ================= THEME TOGGLE =================

const toggleBtn =
document.getElementById(
    "themeToggle"
);

if(toggleBtn){

    const savedTheme =
    localStorage.getItem(
        "theme"
    );

    if(savedTheme === "light"){

        document.body.classList.add(
            "light-mode"
        );

        toggleBtn.innerHTML = "🌙";

    }else{

        toggleBtn.innerHTML = "☀️";
    }

    toggleBtn.addEventListener(
    "click",
    ()=>{

        document.body.classList.toggle(
            "light-mode"
        );

        if(
            document.body.classList.contains(
                "light-mode"
            )
        ){

            localStorage.setItem(
                "theme",
                "light"
            );

            toggleBtn.innerHTML = "🌙";

        }else{

            localStorage.setItem(
                "theme",
                "dark"
            );

            toggleBtn.innerHTML = "☀️";
        }
    });
}


// ================= MOBILE MENU =================

const menuBtn =
document.getElementById(
    "menuBtn"
);

const navLinks =
document.getElementById(
    "navLinks"
);

if(menuBtn && navLinks){

    menuBtn.addEventListener(
    "click",
    ()=>{

        navLinks.classList.toggle(
            "show-menu"
        );
    });
}


// ================= TYPING EFFECT =================

const roles = [

    "Frontend Developer",

    "JavaScript Enthusiast",

    "UI Designer",

    "Responsive Web Developer",

    "BCA Student"

];

let roleIndex = 0;

let letterIndex = 0;

let isDeleting = false;

const typing =
document.getElementById(
    "typing"
);

function typeEffect(){

    if(!typing) return;

    const currentRole =
    roles[roleIndex];

    if(isDeleting){

        typing.textContent =

        currentRole.substring(
            0,
            letterIndex--
        );

    }else{

        typing.textContent =

        currentRole.substring(
            0,
            letterIndex++
        );
    }

    let speed =
    isDeleting ? 60 : 120;

    if(
        !isDeleting &&
        letterIndex ===
        currentRole.length + 1
    ){

        speed = 1200;

        isDeleting = true;

    }else if(
        isDeleting &&
        letterIndex === 0
    ){

        isDeleting = false;

        roleIndex =
        (roleIndex + 1)
        % roles.length;

        speed = 250;
    }

    setTimeout(
        typeEffect,
        speed
    );
}

typeEffect();


// ================= ACTIVE NAV LINK =================

const sections =
document.querySelectorAll(
    "section"
);

const navItems =
document.querySelectorAll(
    ".nav-links a"
);

window.addEventListener(
"scroll",
()=>{

    let current = "";

    sections.forEach((section)=>{

        const sectionTop =
        section.offsetTop;

        if(
            pageYOffset >=
            sectionTop - 200
        ){

            current =
            section.getAttribute(
                "id"
            );
        }
    });

    navItems.forEach((link)=>{

        link.classList.remove(
            "active"
        );

        if(
            link.getAttribute(
                "href"
            ) === `#${current}`
        ){

            link.classList.add(
                "active"
            );
        }
    });
});


// ================= HEADER SHADOW =================

window.addEventListener(
"scroll",
()=>{

    const header =
    document.querySelector(
        "header"
    );

    if(header){

        if(window.scrollY > 50){

            header.style.boxShadow =

            "0 4px 25px rgba(0,0,0,0.35)";

        }else{

            header.style.boxShadow =
            "0 8px 30px rgba(0,0,0,0.15)";
        }
    }
});


// ================= PROGRESS BAR =================

window.addEventListener(
"scroll",
()=>{

    const progressBar =
    document.getElementById(
        "progressBar"
    );

    if(progressBar){

        const scrollTop =
        document.documentElement
        .scrollTop;

        const scrollHeight =

        document.documentElement
        .scrollHeight -

        document.documentElement
        .clientHeight;

        const scrollPercent =

        (scrollTop / scrollHeight)
        * 100;

        progressBar.style.width =

        scrollPercent + "%";
    }
});


// ================= SCROLL TO TOP =================

const scrollTopBtn =
document.getElementById(
    "scrollTopBtn"
);

if(scrollTopBtn){

    window.addEventListener(
    "scroll",
    ()=>{

        if(window.scrollY > 400){

            scrollTopBtn.style.display =
            "block";

        }else{

            scrollTopBtn.style.display =
            "none";
        }
    });

    scrollTopBtn.addEventListener(
    "click",
    ()=>{

        window.scrollTo({

            top:0,

            behavior:"smooth"
        });
    });
}


// ================= BUTTON EFFECT =================

const buttons =
document.querySelectorAll(

    ".btn,\
    .project-btn,\
    .github-btn"

);

buttons.forEach((button)=>{

    button.addEventListener(
    "mouseenter",
    ()=>{

        button.style.transform =
        "translateY(-5px)";
    });

    button.addEventListener(
    "mouseleave",
    ()=>{

        button.style.transform =
        "translateY(0px)";
    });
});


// ================= PROJECT FILTER =================

const filterBtns =
document.querySelectorAll(
    ".filter-btn"
);

const filterCards =
document.querySelectorAll(
    ".project-card"
);

filterBtns.forEach((btn)=>{

    btn.addEventListener(
    "click",
    ()=>{

        filterBtns.forEach((b)=>{

            b.classList.remove(
                "active"
            );
        });

        btn.classList.add(
            "active"
        );

        const filter =
        btn.dataset.filter;

        filterCards.forEach((card)=>{

            if(
                filter === "all" ||

                card.dataset.category
                === filter
            ){

                card.style.display =
                "flex";

            }else{

                card.style.display =
                "none";
            }
        });
    });
});



// ================= RESUME MODAL =================

const resumeBtn =
document.getElementById(
    "resumePreviewBtn"
);

const resumeModal =
document.getElementById(
    "resumeModal"
);

const closeResume =
document.getElementById(
    "closeResume"
);

if(resumeBtn && resumeModal){

    resumeBtn.addEventListener(
    "click",
    ()=>{

        resumeModal.style.display =
        "flex";
    });
}

if(closeResume && resumeModal){

    closeResume.addEventListener(
    "click",
    ()=>{

        resumeModal.style.display =
        "none";
    });
}



// ================= SMOOTH SCROLL =================

document.querySelectorAll(
    'a[href^="#"]'
).forEach((anchor)=>{

    anchor.addEventListener(
    "click",
    function(e){

        e.preventDefault();

        const target =
        document.querySelector(

            this.getAttribute(
                "href"
            )
        );

        if(target){

            target.scrollIntoView({

                behavior:"smooth"
            });
        }

        if(navLinks){

            navLinks.classList.remove(
                "show-menu"
            );
        }
    });
});


// ================= CONSOLE MESSAGE =================

console.log(

"%cWelcome to Nandini's Portfolio 🚀",

"color:#06b6d4;\
font-size:18px;\
font-weight:bold;"

);