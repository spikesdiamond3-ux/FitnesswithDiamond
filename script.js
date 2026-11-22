```javascript
const events = [

  /* MONDAY */
  {
    date: "MON, NOV 23",
    title: "Yoga Six Las Colinas: Free Yoga for Everybody",
    category: "YOGA",
    time: "5:45 PM",
    location: "Gables Water Street Park, Las Colinas",
    price: "FREE",
    description: "Enjoy a free community yoga session with Yoga Six. Everyone is welcome!",
    type: "yoga",
    link: "https://www.eventbrite.com/e/free-yoga-at-gables-water-street-park-in-las-colinas-tickets-2004403983271?aff=ebdssbdestsearch&dsrp_sid=50f03956-69dc-4535-b46e-d7e301c1b93c&dsrp_item_id=2004403983271"
  },

  /* TUESDAY */
  {
    date: "TUE, NOV 24",
    title: "TNP Fitness Dallas: Turbo Kickboxing",
    category: "FITNESS",
    time: "7:00 PM",
    location: "Kidd Springs Park, Dallas",
    price: "FREE",
    description: "Get moving with a free community Turbo Kickboxing workout hosted by TNP Fitness Dallas.",
    type: "fitness",
    link: "https://www.instagram.com/turbokickdallas?bqrl=eng2bnh3Zmo1MWFv"
  },

  /* WEDNESDAY */
  {
    date: "WED, NOV 25",
    title: "Toyota Music Factory: Yoga on The Plaza",
    category: "YOGA",
    time: "6:00 PM",
    location: "The Toyota Music Factory, Irving",
    price: "FREE",
    description: "Take a midweek break and enjoy a free outdoor yoga session at the Toyota Music Factory.",
    type: "yoga",
    link: "https://lascolinas.org/event/yoga-on-the-plaza-at-the-toyota-music-factory/2026-11-25"
  },

  /* THURSDAY */
  {
    date: "THU, NOV 26",
    title: "Dallas YMCA Turkey Trot",
    category: "RUN",
    time: "8:30 AM",
    location: "Dallas City Hall",
    price: "VARIOUS PRICING",
    description: "Celebrate Thanksgiving with the Dallas YMCA Turkey Trot! Participate in the costume contest for a chance to win various prizes. Registration closes in 3 days.",
    type: "run",
    link: "https://raceroster.com/events/2026/117103/dallas-ymca-turkey-trot?_gl=1%2A1o3gl9m%2A_gcl_au%2AODQxMDE4ODYyLjE3OTUzNzU2NDU.%2A_ga%2AMjg5ODc0MDM5LjE3OTUzNzU2NDU.%2A_ga_1HSVCG2NC3%2AczE3OTUzNzU2NDUkbzEkZzEkdDE3OTUzNzc0ODgkajUyJGwwJGgxMzA5OTg1NDU0&fbclid=PAVERFWAVwKcZleHRuA2FlbQIxMABwZG9mAmZkaWQWUStqXFPqoAqsH1YqFPSWan6Kz7XkkXNydGMGYXBwX2lkDzEyNDAyNDU3NDI4NzQxNAABp_Jailsr1vLjorqrclqg0oK3z3NIW2m1vIf3nj68yXKhm6FPhplfSGvfs2Kp_aem_G1Kl8PfFiTdzgfnihYzADQ"
  },

  /* FRIDAY */
  {
    date: "FRI, NOV 27",
    title: "Second Side Yoga: Turkey Detox",
    category: "YOGA",
    time: "9:00 AM",
    location: "Dallas, TX",
    price: "$33 DROP-IN",
    description: "Take 75 minutes to rest, restore, and reset after Thanksgiving with a Turkey Detox yoga session.",
    type: "yoga",
    link: "https://www.secondsideyoga.com/rates"
  },

  /* SATURDAY */
  {
    date: "SAT, NOV 28",
    title: "111 Pilates: Rest, Restore, Radiate",
    category: "PILATES",
    time: "9:00 AM",
    location: "Cedar Hill, TX",
    price: "$25 EVENT | $75 LIP FLIP",
    description: "Join nurse practitioner Mara for a wellness experience featuring Pilates, a complimentary aesthetic consultation, and a complimentary anti-aging drink.",
    type: "pilates",
    link: "https://www.eventbrite.com/e/rest-restore-radiate-tickets-2005225642877?aff=oddtdtcreator&utm_source=ig&utm_medium=social&utm_content=link_in_bio&fbclid=PAdGRleAVwXb9leHRuA2FlbQIxMQBwZG9mAmZkaWQWUStf9uPrxxdchOZe9DXOzGE4tbXyDHNydGMGYXBwX2lkDzEyNDAyNDU3NDI4NzQxNAABp7bXl7E45djW1wWPXT1XytI4jlpG_JPCEgY5cvmm4RgTlRWbrusU_lSQtv7H_aem_b1EdNgLuaHxcRz2b0d03Nw"
  },
  {
    date: "SAT, NOV 28",
    title: "Make The Healthy Choice: Group Bike Ride",
    category: "WALK",
    time: "10:00 AM",
    location: "Glendale Park",
    price: "SEE EVENT DETAILS",
    description: "Enjoy a 9–10 mile group bike ride along Runyon Creek Trail with a 10-minute break. All about movement, community, and making the healthy choice!",
    type: "run",
    link: "https://www.makethc.org/events/group-bike-ride-runyon-creek-trail-glendale-park-to-unt-dallas-10/form?utm_source=ig&utm_medium=social&utm_content=link_in_bio&fbclid=PAdGRleAVwK6FleHRuA2FlbQIxMQBwZG9mAmZkaWQWUSscQkkk1uYav4wB59qteGcz6Nl9YnNydGMGYXBwX2lkDzEyNDAyNDU3NDI4NzQxNAABp0fNBSdev2QUCGwTZu7w0I5QICJfnPj4jsmj7neYQQ6F31AMQ2guwu010ijE_aem_B8A9LhoQ2TdDJ61HTzwFtg"
  },

  /* SUNDAY */
  {
    date: "SUN, NOV 29",
    title: "April Sculpt & Shape Me Dallas: The Seasonal Sculpt",
    category: "PILATES",
    time: "1:00 PM OR 2:00 PM",
    location: "Kumbala Dance Studio",
    price: "$50",
    description: "Enjoy a 45-minute Pilates session with matcha or coffee, a giveaway entry for a $100 Alo gift card, and $25 Shape Me Dallas credit.",
    type: "pilates",
    link: "https://m.youtube.com/watch?v=7984exfjjSw"
  }

];

const eventGrid = document.getElementById("event-grid");

/* ---------------------------------
   RENDER EVENTS
--------------------------------- */

function renderEvents(filter = "all") {
  if (!eventGrid) return;

  let filteredEvents = events;

  if (filter === "fitness") {
    filteredEvents = events.filter(event =>
      event.category === "FITNESS"
    );
  }

  if (filter === "wellness") {
    filteredEvents = events.filter(event =>
      event.category === "WELLNESS"
    );
  }

  if (filter === "pilates") {
    filteredEvents = events.filter(event =>
      event.category === "PILATES" ||
      event.category === "YOGA" ||
      event.type === "yoga"
    );
  }

  if (filter === "run") {
    filteredEvents = events.filter(event =>
      event.category === "RUN" || event.category === "WALK"
    );
  }

  if (filter === "free") {
    filteredEvents = events.filter(event =>
      event.price.toUpperCase().startsWith("FREE")
    );
  }

  if (filteredEvents.length === 0) {
    eventGrid.innerHTML = `
      <div class="no-events">
        <p>No events found in this category this week.</p>
      </div>
    `;
    return;
  }

  eventGrid.innerHTML = filteredEvents.map(event => `
    <article class="event-card">
      <div class="event-image ${event.type}">
        <span class="event-date">${event.date}</span>
      </div>

      <div class="event-body">
        <span class="event-category">${event.category}</span>
        <h3>${event.title}</h3>

        <div class="event-meta">
          <span>🕐 &nbsp; ${event.time}</span>
          <span>⌖ &nbsp; ${event.location}</span>
          <span>♥ &nbsp; ${event.price}</span>
        </div>

        <p class="event-description">${event.description}</p>

        ${
          event.link
            ? `<a class="event-link" href="${event.link}" target="_blank" rel="noopener noreferrer">
                 VIEW DETAILS &nbsp; →
               </a>`
            : ""
        }
      </div>
    </article>
  `).join("");
}

/* Show all events when page loads */
renderEvents();

/* ---------------------------------
   FILTER LINKS
--------------------------------- */

document.querySelectorAll("[data-filter]").forEach(link => {
  link.addEventListener("click", event => {
    event.preventDefault();

    const filter = link.dataset.filter;
    renderEvents(filter);

    const eventsSection = document.getElementById("events");

    if (eventsSection) {
      eventsSection.scrollIntoView({
        behavior: "smooth",
        block: "start"
      });
    }

    document.querySelectorAll(".main-nav a").forEach(navLink => {
      navLink.classList.remove("active");
    });

    const matchingNav = document.querySelector(
      `.main-nav a[data-filter="${filter}"]`
    );

    if (matchingNav) {
      matchingNav.classList.add("active");
    }

    if (mainNav && menuToggle) {
      mainNav.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
    }
  });
});

/* ---------------------------------
   VIEW ALL EVENTS
--------------------------------- */

document.querySelectorAll('a[href="#events"]:not([data-filter])').forEach(link => {
  link.addEventListener("click", event => {
    event.preventDefault();

    renderEvents("all");

    const eventsSection = document.getElementById("events");

    if (eventsSection) {
      eventsSection.scrollIntoView({
        behavior: "smooth",
        block: "start"
      });
    }

    document.querySelectorAll(".main-nav a").forEach(navLink => {
      navLink.classList.remove("active");
    });

    const thisWeek = document.querySelector(
      '.main-nav a[data-filter="all"]'
    );

    if (thisWeek) {
      thisWeek.classList.add("active");
    }
  });
});

/* ---------------------------------
   YEAR
--------------------------------- */

const yearElement = document.getElementById("year");

if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}

/* ---------------------------------
   MOBILE MENU
--------------------------------- */

const menuToggle = document.querySelector(".menu-toggle");
const mainNav = document.querySelector(".main-nav");

if (menuToggle && mainNav) {
  menuToggle.addEventListener("click", () => {
    const isOpen = mainNav.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });
}

document.querySelectorAll(".main-nav a").forEach(link => {
  link.addEventListener("click", () => {
    if (mainNav && menuToggle) {
      mainNav.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
    }
  });
});

/* ---------------------------------
   NEWSLETTER
--------------------------------- */

const signupForm = document.getElementById("signup-form");

if (signupForm) {
  signupForm.addEventListener("submit", event => {
    event.preventDefault();

    alert(
      "Thanks for joining the weekly finds! Newsletter signup is coming soon."
    );
  });
}

/* ---------------------------------
   CLEAN INTERNAL URLS
--------------------------------- */

if (window.location.search) {
  window.history.replaceState(
    {},
    document.title,
    window.location.pathname + window.location.hash
  );
}
```
