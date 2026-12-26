
/* OPEN INVITATION */

function openInvitation() {

    document.body.classList.add("invitation-open");

    window.scrollTo({
        top: 0,
        behavior: "instant"
    });

    const music = document.getElementById("weddingMusic");

    if (music) {
        music.play().catch(error => {
            console.log("Music error:", error);
        });
    }

    // Start automatic scrolling after opening
    setTimeout(function() {
        startAutoScroll();
    }, 1000);
}


/* WEDDING COUNTDOWN */

function updateCountdown() {

    const weddingDate =
        new Date("2027-01-14T11:00:00+05:30").getTime();

    const now = new Date().getTime();

    const difference = weddingDate - now;

    if (difference <= 0) {
        document.getElementById("days").textContent = "00";
        document.getElementById("hours").textContent = "00";
        document.getElementById("minutes").textContent = "00";
        document.getElementById("seconds").textContent = "00";
        return;
    }

    const days = Math.floor(
        difference / (1000 * 60 * 60 * 24)
    );

    const hours = Math.floor(
        (difference / (1000 * 60 * 60)) % 24
    );

    const minutes = Math.floor(
        (difference / (1000 * 60)) % 60
    );

    const seconds = Math.floor(
        (difference / 1000) % 60
    );

    document.getElementById("days").textContent = days;
    document.getElementById("hours").textContent = hours;
    document.getElementById("minutes").textContent = minutes;
    document.getElementById("seconds").textContent = seconds;
}

updateCountdown();
setInterval(updateCountdown, 1000);


/* WALL OF WISHES */

const wishForm = document.getElementById("wishForm");

if (wishForm) {

    wishForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const name = document.getElementById("guestName").value.trim();
        const location = document.getElementById("guestLocation").value.trim();
        const wish = document.getElementById("guestWish").value.trim();

        if (!name || !wish) {
            alert("Please enter your name and wishes.");
            return;
        }

        const card = document.createElement("div");
        card.className = "wish-card";

        const top = document.createElement("div");
        top.className = "wish-card-top";

        const label = document.createElement("span");
        label.textContent = "♥ WITH PRAYERFUL WISHES";

        const place = document.createElement("span");
        place.textContent = "♧ " + (location || "With Love");

        top.append(label, place);

        const message = document.createElement("p");
        message.className = "wish-message";
        message.textContent = '"' + wish + '"';

        const divider = document.createElement("div");
        divider.className = "wish-divider";

        const author = document.createElement("p");
        author.className = "wish-author";
        author.textContent = "— " + name;

        card.append(top, message, divider, author);

        document.getElementById("wishCards").prepend(card);

        wishForm.reset();

        alert("Your wishes have been added! Thank you ❤️");

    });

}


/* SCROLL REVEAL ANIMATION */

const observer = new IntersectionObserver(

    function(entries) {

        entries.forEach(function(entry) {

            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
                observer.unobserve(entry.target);
            }

        });

    },

    {
        threshold: 0.12
    }

);

document.querySelectorAll(".reveal").forEach(function(section) {
    observer.observe(section);
});


/* RETURN TO TOP - SECOND PAGE */

const returnTop = document.querySelector(".return-top");

if (returnTop) {

    returnTop.addEventListener("click", function(event) {

        event.preventDefault();

        stopAutoScroll();

        document.body.classList.add("invitation-open");

        const invitationPage = document.getElementById("invitation");

        if (invitationPage) {
            invitationPage.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });
        }

    });

}


/* AUTOMATIC SCROLL WITH PAUSE / RESUME */

let autoScrollTimer = null;
let isAutoScrolling = false;

function startAutoScroll() {

    if (autoScrollTimer !== null) return;

    isAutoScrolling = true;
    updateScrollButton();

    autoScrollTimer = setInterval(function() {

        window.scrollBy(0, 1);

        const atBottom =
            window.innerHeight + window.scrollY >=
            document.documentElement.scrollHeight - 2;

        if (atBottom) {
            stopAutoScroll();
        }

    }, 30);
}


function stopAutoScroll() {

    if (autoScrollTimer !== null) {
        clearInterval(autoScrollTimer);
        autoScrollTimer = null;
    }

    isAutoScrolling = false;
    updateScrollButton();
}


function toggleAutoScroll() {

    if (isAutoScrolling) {
        stopAutoScroll();
    } else {
        startAutoScroll();
    }

}


function updateScrollButton() {

    const button = document.getElementById("autoScrollBtn");

    if (button) {
        button.textContent = isAutoScrolling
            ? "⏸ PAUSE"
            : "▶ RESUME";
    }

}
