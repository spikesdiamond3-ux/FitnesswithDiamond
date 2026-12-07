
const events = [
  {
    date: "MON, DEC 7",
    title: "Breezy Movements: Yoga & Sound Bath",
    category: "WELLNESS",
    time: "8:00 AM",
    location: "Zen Wellness",
    price: "$25",
    description: "Ease into the week with a yoga class and restorative sound bath.",
    type: "yoga",
    link: "https://www.zenwellness-studio.com/classschedule?utm_source=ig&utm_medium=social&utm_content=link_in_bio&fbclid=PAdGRleAWC8QJleHRuA2FlbQExAHBkb2YCZmRpZBZROm2eVK09QwSVvDiMy_dyf36cXjtHc3J0YwZhcHBfaWQPMTI0MDI0NTc0Mjg3NDE0AAGn3CmBQ46_OOu0WyuGBWdrW8a77rTH9HBD-gW6HbKWRNrpzdXdaHfBak0PRjI_aem_JSpeZMuGDYEnFCOayjmMQQ",
    holidayHighlight: false
  },
  {
    date: "MON, DEC 7",
    title: "Faith in Motion Run Club: Free 5K",
    category: "RUN",
    time: "5:30 PM",
    location: "Texas Live",
    price: "FREE",
    description: "Start your Monday with a community 5K, then stick around for the Cowboys vs. Seahawks watch party afterward.",
    type: "run",
    link: "https://www.instagram.com/faithinmotion_runclub?lqvp=eXg3Y3diYWp4MGlt",
    holidayHighlight: false
  },
  {
    date: "TUE, DEC 8",
    title: "Toyota Music Factory: Yoga on the Plaza",
    category: "YOGA",
    time: "6:00 PM",
    location: "Toyota Music Factory, Irving",
    price: "FREE",
    description: "Take a midweek movement break with a free outdoor yoga session.",
    type: "yoga",
    link: "",
    holidayHighlight: false
  },
  {
    date: "WED, DEC 9",
    title: "Women's Walk Club: Festive Fits for December",
    category: "WALK",
    time: "6:00 PM",
    location: "Las Colinas",
    price: "FREE",
    description: "Meet the Women's Walk Club for a festive December community walk. Wear a look that celebrates the season.",
    type: "run",
    link: "https://www.instagram.com/womenswalkclub?knvt=MTQ3aWlqd3Z1eGZ1ag==",
    holidayHighlight: true
  },
  {
    date: "WED, DEC 9",
    title: "Details by Keeks: Pilates & Prayers",
    category: "PILATES",
    time: "6:00 PM",
    location: "Ervay Theater",
    price: "$5",
    description: "Enjoy 45 minutes of Pilates, devotional prayer, complimentary Alani Nu, and food and beverages available for purchase.",
    type: "pilates",
    link: "https://posh.vip/e/pilates-prayer-a-season-of-peace-?utm_source=ig&utm_medium=social&utm_content=link_in_bio&fbclid=PAdGRleAWCzYBleHRuA2FlbQIxMQBwZG9mAmZkaWQWUTkwtg1IeyVd9uIr0FmlBUwc2LtcP3NydGMGYXBwX2lkDzEyNDAyNDU3NDI4NzQxNAABpzbHxt0X9fvhZes84JRoY4m2lC06lU6E9OZWU6ffkuqDIBAscrHHk3DifxfZ_aem_e4Ew1E60xvGGGAz81L28hw",
    holidayHighlight: false
  },
  {
    date: "THU, DEC 10",
    title: "COBA Dallas: Abs with a Twist",
    category: "FITNESS",
    time: "6:30 PM",
    location: "2800 Canton St, Dallas, TX 75226",
    price: "$32.53",
    description: "Switch up your routine with this core-focused workout at COBA Dallas.",
    type: "fitness",
    link: "https://spkeasy.com/Coba-Dallas/Abs-with-a-Twist-at-COBA?eid=EVE-22U1MY",
    holidayHighlight: false
  },
  {
    date: "FRI, DEC 11",
    title: "Oak Cliff Pilates: DJ Mat Class",
    category: "PILATES",
    time: "6:00 PM",
    location: "Greenville Studio, Dallas",
    price: "$30",
    description: "Get hyped for a mat class with a live DJ.",
    type: "pilates",
    link: "https://www.oakcliffpilates.com/events?utm_source=ig&utm_medium=social&utm_content=link_in_bio&fbclid=PAdGRleAWCyT9leHRuA2FlbQIxMQBwZG9mAmZkaWQWUTnwJrNtuRGEPZweWW-IBWLVBmSiQnNydGMGYXBwX2lkDzEyNDAyNDU3NDI4NzQxNAABpwz5AFBkgzkA9NCgIjX_OYElpSUEoHo2WvX_ekg-78sz3kzzpZws7rMAohTi_aem_q49ZGIjxhqK_HfIQk8726g",
    holidayHighlight: false
  },
  {
    date: "FRI, DEC 11",
    title: "The Sculpt Squad: Sculpt & Give",
    category: "FITNESS",
    time: "6:30 PM",
    location: "Dallas, TX",
    price: "$15",
    description: "Enjoy a 50-minute full-body workout with grip socks and small treats. Bring one new, unwrapped toy; donations will benefit Dallas LIFE Homeless Shelter.",
    type: "fitness",
    link: "https://www.eventbrite.com/e/15-in-studio-sculpt-workout-toy-drive-tickets-2005626475779?aff=oddtdtcreator&keep_tld=true",
    holidayHighlight: true
  },
  {
    date: "FRI, DEC 11",
    title: "Connect Studio DFW: Deep Stretch & Sound Bath",
    category: "WELLNESS",
    time: "7:15 PM",
    location: "Dallas, TX",
    price: "$25 drop-in",
    description: "Unwind with 45 minutes of stretching followed by 15 minutes of sound bath.",
    type: "yoga",
    link: "https://www.instagram.com/connectstudiodfw?knvt=aWZodGI1anh2M2k=",
    holidayHighlight: false
  },
  {
    date: "FRI, DEC 11",
    title: "Fuerye_y_fierce: Women's Boxing & Kickboxing",
    category: "FITNESS",
    time: "7:30 PM",
    location: "Dallas, TX",
    price: "$15",
    description: "Build confidence and get moving with a women's boxing and kickboxing session.",
    type: "fitness",
    link: "https://sweatpals.com/event/runliftbox-1a2/2026-12-11?sourceCollection=9f1bbd08-cee7-4113-bb35-b4b9d0d4c6b6&sourcePosition=1&sourceType=community_page&impressionId=13808000-b196-4ed8-bc02-1ae0478989a0&utm_source=sweatpals_web&utm_medium=community_page_9f1bbd08-cee7-4113-bb35-b4b9d0d4c6b6&utm_campaign=web_community_page&utm_content=landing",
    holidayHighlight: false
  },
  {
    date: "SAT, DEC 12",
    title: "Knetic RX: HIIT RX",
    category: "FITNESS",
    time: "8:30 AM",
    location: "Fabletics, NorthPark Center",
    price: "FREE",
    description: "Expect explosive intervals, strategic recovery, and full-body movement. Wear Christmas colors.",
    type: "fitness",
    link: "https://www.kneticrx.com/krxevent?utm_source=ig&utm_medium=social&utm_content=link_in_bio&fbclid=PAdGRleAWC1BlleHRuA2FlbQIxMQBwZG9mAmZkaWQWUTkhBRvd5El1XNs7fhQ4xb384fY4n3NydGMGYXBwX2lkDzEyNDAyNDU3NDI4NzQxNAABpweWIhDd4rMfUOzELY08XYdHOXfwAT0k7qWW3CHnysYyTt6d30_xlDPbb6Rv_aem_8mqcOAbHzqx-bkQYI6QjEA",
    holidayHighlight: true
  },
  {
    date: "SAT, DEC 12",
    title: "The Reformer Room: Pilates x Soft Launch Ice Cream",
    category: "PILATES",
    time: "9:00 AM + various sessions",
    location: "The Reformer Room, Dallas",
    price: "Ice cream $9",
    description: "Pair your Pilates plans with a soft-serve and yogurt bowl launch featuring a lighter, higher-protein take on ice cream.",
    type: "pilates",
    link: "https://www.instagram.com/thereformerroomdallas?knvt=bWhoNzJtM2Zpcjdp",
    holidayHighlight: false
  },
  {
    date: "SAT, DEC 12",
    title: "Bodied by La x Chiseled by Chi: Sculpt Strength & Burn",
    category: "FITNESS",
    time: "10:00 AM",
    location: "DDD Performance",
    price: "$30",
    description: "A 25-minute sculpt session followed by 25 minutes of strength training. Red or green dress code.",
    type: "fitness",
    link: "https://www.bodiedbyla.com/store-shop/p/the-hourglass-flow-fullbody-yoga-sculpt-nypnc-bbyr8-f7nyr-j5n5l-l749l-7lkmh",
    holidayHighlight: true
  },
  {
    date: "SAT, DEC 12",
    title: "AKF Dallas: Community Wellness Celebration",
    category: "WELLNESS",
    time: "11:00 AM",
    location: "Strauss Square, Dallas",
    price: "$25 general admission / $100 family",
    description: "A family-friendly celebration held in partnership with the BMW Dallas Marathon Festival, bringing together community, wellness, entertainment, and global impact.",
    type: "yoga",
    link: "https://tickets.akfdallas.org/events/akfdallas/2226765?fbclid=PAVERFWAWC16NleHRuA2FlbQIxMABwZG9mAmZkaWQWUTlYMq8lSu2I9KI8kGvZc8ItnpUmCXNydGMGYXBwX2lkDzEyNDAyNDU3NDI4NzQxNAABpzxZAlyKYse0pZD8OYye1XDFt9r6R1ORaILMhy5ZDQeIAd5Aq71GzoSU5YF8_aem_K57tInkVy1pPb5PChrogow",
    holidayHighlight: false
  },
  {
    date: "SAT, DEC 12",
    title: "Gllow Experience Bar x Spiced Pilates: Sculpt & Glow",
    category: "WELLNESS",
    time: "11:30 AM",
    location: "Frisco, TX",
    price: "$65",
    description: "An immersive wellness experience combining intentional movement, creativity, and luxurious self-care.",
    type: "yoga",
    link: "https://yourgllow.com/products/sculpt-amp-glow-pilates-body-butter-experience?utm_source=ig&utm_medium=social&utm_content=link_in_bio&fbclid=PAdGRleAWCwQtleHRuA2FlbQIxMQBwZG9mAmZkaWQWUTm9I06wY3c16wO6UTaxzIUrIy2t8XNydGMGYXBwX2lkDzEyNDAyNDU3NDI4NzQxNAABp6ptfN9RP6uolA11lpGY9EciAgIYA-dD_iYL74HSn-quhqG7DXWo1QKhpp8Z_aem_9J3zbQoN1rcpiFkJuJAoiw",
    holidayHighlight: false
  },
  {
    date: "SAT, DEC 12",
    title: "F45: HYROX Race Prep Sessions",
    category: "FITNESS",
    time: "11:30 AM",
    location: "Dallas Arena",
    price: "SEE EVENT DETAILS",
    description: "Train for HYROX with exercises targeting muscular endurance, strength, fatigue, heart rate, and running under fatigue.",
    type: "fitness",
    link: "https://www.hrtrainingatf45dallas.com/?utm_content=link_in_bio&fbclid=PAdGRleAWCwrNleHRuA2FlbQIxMQBwZG9mAmZkaWQWUTl9OK9jsi3o9S5fr4uqIsWBAosW_nNydGMGYXBwX2lkDzEyNDAyNDU3NDI4NzQxNAABp1F7e_4Br-_A_bMUMmFJbM77eYsS3QP7DFGeDz84ZQHcH3YcMq3JxfnyqBEh_aem_gq0MBA0VTEd0tt-6lAnRkA",
    holidayHighlight: false
  },
  {
    date: "SAT, DEC 12",
    title: "Melanin Miles: Christmas Pajama Walk",
    category: "WALK",
    time: "6:00 PM",
    location: "SEE SIGN-UP DETAILS",
    price: "FREE",
    description: "Celebrate the season with a Christmas pajama community walk. Sign-up required.",
    type: "run",
    link: "https://docs.google.com/forms/d/19W-ZV2ZAgEdqeIJRK6oHo-bPFYgFzWTAF1xAAvfXTDo/viewform?edit_requested=true",
    holidayHighlight: true
  },
  {
    date: "SAT, DEC 12",
    title: "Go Outside Girlies: Walk & Talk",
    category: "WALK",
    time: "SEE EVENT DETAILS",
    location: "Plano, TX",
    price: "FREE",
    description: "Get outside, move, and connect with the Go Outside Girlies community.",
    type: "run",
    link: "https://www.instagram.com/gooutside_girlies?gwpx=YXRxdWpvZmw5M250",
    holidayHighlight: false
  },
  {
    date: "SUN, DEC 13",
    title: "Texas Pickleball: Holly Jolly Pickleball",
    category: "SPORTS",
    time: "3:00 PM",
    location: "Roanoke, TX",
    price: "$29.99",
    description: "Bring your holiday spirit to the court for an ugly sweater contest. Santa picks the winner, who takes home a paddle.",
    type: "sports",
    link: "https://www.instagram.com/txpklball?bqrl=MTBsdTg4b2o3OHMwaA==",
    holidayHighlight: true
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
      event.category === "RUN" ||
      event.category === "WALK"
    );
  }

  if (filter === "free") {
    filteredEvents = events.filter(event =>
      event.price.toUpperCase().startsWith("FREE")
    );
  }

  if (filter === "holiday") {
    filteredEvents = events.filter(event =>
      event.holidayHighlight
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
    <article class="event-card ${event.holidayHighlight ? "holiday-event" : ""}">

      <div class="event-image ${event.type}">
        <span class="event-date">${event.date}</span>
        ${event.holidayHighlight
          ? '<span class="holiday-badge">HOLIDAY PICK</span>'
          : ""}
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
