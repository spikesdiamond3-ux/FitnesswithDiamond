const events = [
  {
    "date": "MON, NOV 2",
    "title": "Run It Up Dallas: HBCU Homecoming Fun Run",
    "category": "RUN",
    "time": "7:00 PM",
    "location": "Paul Quinn College",
    "price": "FREE",
    "description": "Celebrate HBCU homecoming with a community fun run featuring a live DJ, vendors, walking, and community connection.",
    "type": "run",
    "link": "https://www.instagram.com/runitup_dallas?dlrf=MWJ2dnNreHZzZ3c1Mg=="
  },
  {
    "date": "MON, NOV 2",
    "title": "The Sound at Cypress Waters: Zumba at the Sound",
    "category": "FITNESS",
    "time": "TIME NOT LISTED",
    "location": "Cypress Waters, Dallas, TX",
    "price": "FREE",
    "description": "Get moving with a free Zumba session at The Sound at Cypress Waters. Check the event page for event-time details.",
    "type": "fitness",
    "link": "https://facebook.com/events/999249719364161"
  },
  {
    "date": "MON, NOV 2 – ALL WEEK",
    "title": "Simply Graceful Pilates: Grand Opening Week",
    "category": "PILATES",
    "time": "DROP-IN CLASSES ALL WEEK",
    "location": "Arlington, TX",
    "price": "$12",
    "description": "Celebrate grand opening week with $12 drop-in Pilates classes. Check the host page for the class schedule and available times.",
    "type": "pilates",
    "link": "https://sweatpals.com/host/Simply_Graceful_Pilates?utm_source=user_share_3c3f9fb1-53ba-49ee-9bc0-05cf4b51fe7c&utm_medium=shared_link&utm_campaign=host_share&utm_content=link_in_bio&fbclid=PAdGRleAVUa8NleQExAHBkb2YCZmRpZBZRFrdH6NIdEkU01HuL9kb__t5Drf3-c3J0YwZhcHBfaWQPMTI0MDI0NTc0Mjg3NDE0AAGn4UMUWDmFQJzsrTXemrlFjoXarrOqH_br9yWDd_eZzQdbpaK0cKxDt6avA3A_aem_XDcKk_Cr5a3xHOg4qT-sig"
  },
  {
    "date": "TUE, NOV 3",
    "title": "Kumbala Dance Studio: Brazilian Samba",
    "category": "FITNESS",
    "time": "8:00 PM",
    "location": "Dallas, TX",
    "price": "$25 DROP-IN / $110 SERIES",
    "description": "Join a five-week Brazilian Samba series. Drop-in classes are $25, or register for the full series for $110.",
    "type": "fitness",
    "link": "https://docs.google.com/forms/d/e/1FAIpQLScJ0Wii3q4mKQBrKbIBIdN10kJpx5clpFPRMRjTuT1Keftnaw/viewform?safe=active"
  },
  {
    "date": "TUE, NOV 3",
    "title": "DFW Young & Social: Salsa Dance Class",
    "category": "FITNESS",
    "time": "6:00 PM",
    "location": "Farmers Branch, TX",
    "price": "$15",
    "description": "A salsa class with multiple levels and different class times for each level. Check the event page for level options.",
    "type": "fitness",
    "link": "https://www.dfwyas.com/all-events/beginner-salsa-dance-class-11-03-26"
  },
  {
    "date": "WED, NOV 4",
    "title": "Beginners Yoga in the Park",
    "category": "YOGA",
    "time": "6:00 PM",
    "location": "Signature Park, Cedar Hill",
    "price": "FREE",
    "description": "A free beginner-friendly yoga session hosted by Cedar Hill Parks and Recreation.",
    "type": "yoga",
    "link": "https://cedarhilltx.com/222/Parks-Recreation"
  },
  {
    "date": "THU, NOV 5",
    "title": "Girls Society Dallas: Volleyball Night",
    "category": "SPORTS",
    "time": "6:30 PM",
    "location": "White Rock Trail, Dallas",
    "price": "FREE",
    "description": "Meet up for a free community volleyball night hosted by Girls Society Dallas.",
    "type": "sports",
    "link": "https://sweatpals.com/event/volleyball-night-b2/2026-11-05"
  },
  {
    "date": "THU, NOV 5",
    "title": "JC’s Boxing Academy: Morning Group Class",
    "category": "FITNESS",
    "time": "9:00 AM",
    "location": "Lewisville, TX",
    "price": "$15",
    "description": "Join a morning group boxing class at JC’s Boxing Academy.",
    "type": "fitness",
    "link": "https://jcsboxing.as.me/schedule/9933b23b?appointmentTypeIds%5B%5D=72509021"
  },
  {
    "date": "FRI, NOV 6",
    "title": "Cancer StrongHer Pickleball",
    "category": "SPORTS",
    "time": "6:00 PM",
    "location": "Chicken N Pickle, Grapevine",
    "price": "FREE FOR FEMALE CANCER SURVIVORS",
    "description": "A free pickleball event specifically for female cancer survivors, in partnership with Chicken N Pickle Grapevine.",
    "type": "sports",
    "link": "https://www.eventbrite.com/e/cancer-strongher-pickleball-november-6-2026-registration-2003688464134"
  },
  {
    "date": "SAT, NOV 7",
    "title": "Content & Connections: The Living Room Experience – The Remnant Prayer Walk",
    "category": "WELLNESS",
    "time": "8:00 AM",
    "location": "Lake Carolyn, Las Colinas",
    "price": "FREE",
    "description": "A free community prayer walk along Lake Carolyn in Las Colinas.",
    "type": "yoga",
    "link": "https://events.ticketleap.com/tickets/thelivingroom24/the-living-room-experience-the-remant-prayer-walk"
  },
  {
    "date": "SAT, NOV 7",
    "title": "Fitness Ambassadors: Move at Mockingbird Station",
    "category": "FITNESS",
    "time": "9:00 AM",
    "location": "Mockingbird Station, Dallas",
    "price": "FREE",
    "description": "Enjoy three 45-minute fitness classes, fun vendors, swag bags, and post-workout experiences.",
    "type": "fitness",
    "link": "https://www.eventbrite.com/e/move-at-mockingbird-station-with-fitness-ambassadors-tickets-2002463768035"
  },
  {
    "date": "SAT, NOV 7",
    "title": "Knetic RX: Breakthrough Scary Hours",
    "category": "FITNESS",
    "time": "9:00 AM",
    "location": "DICK’S House of Sport, Arlington",
    "price": "FREE",
    "description": "A free workout experience featuring community, music, and movement.",
    "type": "fitness",
    "link": "https://www.kneticrx.com/event-details/breakthrough-scary-hours-dead-tired"
  },
  {
    "date": "SAT, NOV 7",
    "title": "Kota Wellness: Pilates on the Plaza",
    "category": "PILATES",
    "time": "9:30 AM",
    "location": "Dallas, TX",
    "price": "FREE",
    "description": "Join Kota Wellness for a free Pilates session on the plaza. Check the host page for event details.",
    "type": "pilates",
    "link": "https://www.instagram.com/kota.wellness?mdxt=cmdiMG1tbXg3bml2"
  },
  {
    "date": "SAT, NOV 7",
    "title": "Unsponsored Anniversary Party",
    "category": "FITNESS",
    "time": "10:00 AM",
    "location": "Iron Kingdom",
    "price": "FREE",
    "description": "A free anniversary celebration with gym vibes, vendors, music, giveaways, and a 2-mile run. The event page says no RSVP is needed just to stop by, though a waitlist is also noted for registration.",
    "type": "fitness",
    "link": "https://posh.vip/e/unsponsored-anniversary-party"
  },
  {
    "date": "SAT, NOV 7",
    "title": "Eleva Fitness: One-Year Anniversary",
    "category": "FITNESS",
    "time": "10:00 AM",
    "location": "Dallas, TX",
    "price": "SEE EVENT DETAILS",
    "description": "Celebrate Eleva Fitness with a fitness challenge, local vendors, and giveaways.",
    "type": "fitness",
    "link": "https://www.instagram.com/_elevafitness"
  },
  {
    "date": "SAT, NOV 7",
    "title": "Texas Pickleball & Saima Mohammed: Ladies Mahjong & Pickleball Social",
    "category": "SPORTS",
    "time": "11:00 AM",
    "location": "SEE EVENT DETAILS",
    "price": "$30 MEMBERS / $44.99 NON-MEMBERS",
    "description": "Enjoy pickleball open play and a Mahjong social, plus two glasses of wine, light refreshments, and a raffle.",
    "type": "sports",
    "link": "https://app.courtreserve.com/Online/Events/Details/16615/AH6O16N16615373?resId=62260308"
  },
  {
    "date": "SAT, NOV 7",
    "title": "Live! by Loews Arlington: Fitness Event",
    "category": "FITNESS",
    "time": "11:00 AM",
    "location": "Live! by Loews, Arlington",
    "price": "FREE",
    "description": "A free fitness event at Live! by Loews Arlington. Visit the event page for class and participation details.",
    "type": "fitness",
    "link": "https://southernstudiosfitness.com/event/live-by-loews"
  },
  {
    "date": "SAT, NOV 7",
    "title": "Sandy Pickleball & The Village Dallas: Clam Slam Sand Volleyball Tournament",
    "category": "SPORTS",
    "time": "12:00 PM",
    "location": "The Village Dallas",
    "price": "$300 PER TEAM",
    "description": "A four-player team tournament featuring seafood, drinks, and music. Each team is guaranteed at least three matches, a 6-lb seafood boil, eight drink tickets, an official Clam Slam T-shirt for every player, and live DJ entertainment. No early eliminations—just nonstop fun!",
    "type": "sports",
    "link": "https://www.thevillagedallas.com/event/clam-slam-sand-volleyball-tournament-at-sandy-pickle/"
  },
  {
    "date": "SAT, NOV 7",
    "title": "Ladies Athletic Club: The Pink Ride",
    "category": "FITNESS",
    "time": "1:30 PM",
    "location": "CycleBar Preston Forest",
    "price": "$10 NON-MEMBERS",
    "description": "Join Ladies Athletic Club for The Pink Ride at CycleBar Preston Forest.",
    "type": "fitness",
    "link": "https://sweatpals.com/event/the-pink-ride-powered-by-cyclebar/2026-11-07/checkout"
  },
  {
    "date": "SAT, NOV 7",
    "title": "Zen Wellness Studios: Pilates & Perfume",
    "category": "PILATES",
    "time": "2:00 PM",
    "location": "SEE EVENT DETAILS",
    "price": "SEE EVENT DETAILS",
    "description": "Enjoy a 45-minute Pilates class followed by 60 minutes of perfume-making, where you can create your own 30 mL fragrance to take home.",
    "type": "pilates",
    "link": "https://momence.com/Zen-Wellness-Studio/Pilates-%26-Perfume-w%2F-Jefri-Spencer/144957635?skipPreview=true"
  },
  {
    "date": "SAT, NOV 7",
    "title": "Dallas Divas: HBCU Style Stands in the Park",
    "category": "FITNESS",
    "time": "3:30 PM",
    "location": "SEE EVENT DETAILS",
    "price": "$5",
    "description": "An HBCU-style dance stands gathering supporting a blanket donation drive for the unhoused community. The first 20 attendees can receive a $5 ticket or make a blanket donation.",
    "type": "fitness",
    "link": "https://www.eventbrite.ca/e/outside-throwing-stands-hbcu-style-dance-stands-tickets-2003950089663"
  },
  {
    "date": "SAT, NOV 7",
    "title": "The CTRL Method: Beginners Heels Class",
    "category": "FITNESS",
    "time": "4:30 PM",
    "location": "Kumbala Dance Studio, Dallas",
    "price": "$17.85",
    "description": "A beginner-friendly heels dance class with The CTRL Method.",
    "type": "fitness",
    "link": "https://www.eventbrite.com/e/the-ctrl-method-beginner-heels-class-nov-7th-registration-2004097797461"
  },
  {
    "date": "SUN, NOV 8",
    "title": "Athletic Zone 214: Final HYROX Sim",
    "category": "FITNESS",
    "time": "7:00 AM",
    "location": "Athletic Zone 214",
    "price": "$23.18",
    "description": "Take on a final HYROX simulation with Athletic Zone 214.",
    "type": "fitness",
    "link": "https://www.eventbrite.com/e/mock-hyrox-tickets-2004104625885"
  },
  {
    "date": "SUN, NOV 8",
    "title": "Carries Pilates: Pilates on the Green",
    "category": "PILATES",
    "time": "8:30 AM",
    "location": "PopStroke, The Colony",
    "price": "$33",
    "description": "Start your morning with a 45-minute mat Pilates class at PopStroke in The Colony.",
    "type": "pilates",
    "link": "https://www.eventbrite.com/e/morning-wellness-tickets-2003307733358"
  },
  {
    "date": "SUN, NOV 8",
    "title": "Oak Cliff Pilates: Wake & Drake",
    "category": "PILATES",
    "time": "9:00 AM",
    "location": "SEE EVENT DETAILS",
    "price": "$45 – WAITLIST",
    "description": "A 45-minute mat Pilates class set to Drake’s Habibti album, followed by a brunch buffet, mimosas, and local vendors. The event is currently listed as waitlist only.",
    "type": "pilates",
    "link": "https://www.oakcliffpilates.com/events"
  },
  {
    "date": "SUN, NOV 8",
    "title": "The Beauty Boost Dallas: Taste of Yoga",
    "category": "YOGA",
    "time": "10:30 AM",
    "location": "SEE EVENT DETAILS",
    "price": "$10 / FREE WITH MEMBERSHIP",
    "description": "Sample 25-minute yoga sessions from different studios, plus health, wellness, and spa experience stations and a yogi swag bag.",
    "type": "yoga",
    "link": "https://sweatpals.com/event/taste-of-yoga-94"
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
      event.category === "PILATES" || event.category === "YOGA" || event.type === "yoga"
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
