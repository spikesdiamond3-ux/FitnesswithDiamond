
const events = [

  /* MONDAY */
  {
    date: "MON, NOV 9",
    title: "Fleet Feet DFW: Braindead Running Club – Adidas x Currex Week",
    category: "RUN",
    time: "6:30 PM",
    location: "Westlake Brewing Company",
    price: "FREE",
    description: "Join Braindead Running Club for a community run featuring Adidas shoe demos and Currex insoles.",
    type: "run",
    link: "https://www.instagram.com/fleetfeetdfw?exln=ZnY3bzFuYWw1OHds"
  },
  {
    date: "MON, NOV 9",
    title: "Dakota Fetti: Oh So Flexy",
    category: "FITNESS",
    time: "7:00 PM",
    location: "Mena's Dance Studio",
    price: "$12 DROP-IN",
    description: "Work on your flexibility and mobility with this dedicated stretch class.",
    type: "fitness",
    link: "https://www.eventbrite.com/e/o-so-flexy-flexibility-stretch-class-tickets-2003639148630?utm_source=ig&utm_medium=social&utm_content=link_in_bio&fbclid=PAdGRleAVdoj9leHRuA2FlbQExAHBkb2YCZmRpZBZRHZ5WO79QSTOA-zdusQecxGWDt9aEc3J0YwZhcHBfaWQPMTI0MDI0NTc0Mjg3NDE0AAGnf-59_mItiY_w14y8gsv2tFO6iGW8Bag_Gz8y1RLKMaecINK2q6FChjYQUao_aem_XXDd3_KlN5GdHgm_G4KFQg"
  },

  /* TUESDAY */
  {
    date: "TUE, NOV 10",
    title: "Echelon DFW: Pickleball & Coat Drive",
    category: "SPORTS",
    time: "6:00 PM",
    location: "Williams Park",
    price: "FREE",
    description: "Enjoy a free community pickleball event while giving back. Bring new or gently used coats and jeans for all ages to donate.",
    type: "sports",
    link: "https://www.instagram.com/echelondfw?psln=MWFxeGM1NHQxamhzZw=="
  },
  {
    date: "TUE, NOV 10",
    title: "T. Boone Pickens YMCA: Pickleball League",
    category: "SPORTS",
    time: "6:30 PM",
    location: "T. Boone Pickens YMCA, Dallas",
    price: "$300 GENERAL / $250 YMCA CORPORATE PARTNERS",
    description: "Join a four-week pickleball league. Teams can consist of 4–6 players. Registration pricing varies for YMCA corporate partners.",
    type: "sports",
    link: "https://dallas.recliquecore.com/programs/82513997/pickleball/#division_82521305"
  },

  /* WEDNESDAY */
  {
    date: "WED, NOV 11",
    title: "Velora Pilates Studio: Latin Night",
    category: "FITNESS",
    time: "6:45 PM",
    location: "Dallas, TX",
    price: "SEE EVENT DETAILS",
    description: "Bring some Latin-inspired energy to your evening with a special Latin Night at Velora Pilates Studio.",
    type: "fitness",
    link: "https://velorapilates.com/?fbclid=PAVERFWAVdkU5leHRuA2FlbQIxMQBwZG9mAmZkaWQWUR3svjM8UUf_d8rOZsNafIOScXhPWHNydGMGYXBwX2lkDzEyNDAyNDU3NDI4NzQxNAABpyFXb9RBb6b8FgJQtXKPJBdD5mR7i66zLX93txP53N0pMAfGrvXlOM4se1nf_aem_y9XeC52H2AIAQQ3m9RPfJw"
  },

  /* THURSDAY */
  {
    date: "THU, NOV 12",
    title: "Girls Society Dallas: Volleyball Night",
    category: "SPORTS",
    time: "6:30 PM",
    location: "Lewisville, TX",
    price: "FREE",
    description: "Meet new people, get active, and enjoy a community volleyball night hosted by Girls Society Dallas.",
    type: "sports",
    link: "https://sweatpals.com/event/volleyball-night-b2/2026-11-17?utm_source=user_share_7133df1d-87ce-439c-a2b9-57652908a96c&utm_medium=shared_link&utm_campaign=event_share&utm_content=link_in_bio&fbclid=PAdGRleAVdk59leHRuA2FlbQIxMQBwZG9mAmZkaWQWUR3rEUW1XX0Fs4f6S4lXU0"
  },

  /* FRIDAY */
  {
    date: "FRI, NOV 13",
    title: "IICE Fitness x Just Call Me Ma: Mob Tour",
    category: "FITNESS",
    time: "6:00 PM",
    location: "SEE EVENT DETAILS",
    price: "$50",
    description: "Join Ma x Marisol for the Mob Tour, bringing movement and community together.",
    type: "fitness",
    link: "https://iicefitness.brandbot-checkout.com/ma-advance-booking.html?utm_source=ig&utm_medium=social&utm_content=link_in_bio&fbclid=PAdGRleAVdm4hleHRuA2FlbQIxMQBwZG9mAmZkaWQWUR2EKrOtAj3o3peXtkHStQPW9rUzvXNydGMGYXBwX2lkDzEyNDAyNDU3NDI4NzQxNAABpxvPO9sZTBK57od56NraUQNomq4dXOsnM05Ew4dBLptxGsYMExp63A5o6U2m_aem__94DaKSRz4zxFF8CwWo7bw"
  },

  /* SATURDAY */
  {
    date: "SAT, NOV 14",
    title: "Hike Her Dallas: Pink Hike",
    category: "WALK",
    time: "7:30 AM",
    location: "Cedar Ridge Preserve",
    price: "FREE",
    description: "Get outside, enjoy the trails, and connect with the community during Hike Her Dallas' Pink Hike.",
    type: "run",
    link: "https://www.hikeher.org/event?utm_source=ig&utm_medium=social&utm_content=link_in_bio&fbclid=PAdGRleAVdjhRleHRuA2FlbQIxMQBwZG9mAmZkaWQWUR0hWmminqia1vUzG4Jt-43NyqzgMHNydGMGYXBwX2lkDzEyNDAyNDU3NDI4NzQxNAABp2jxyRsOGcq0qVBcqvEcoh6qTw9-gnkKuZob6OMCDMd2VqpIqYypoaECS_Xu_aem_aCyBX8NUtWhZfj-Yfvpdcg"
  },
  {
    date: "SAT, NOV 14",
    title: "The Hangar & Health: Movement, Music & Community",
    category: "FITNESS",
    time: "10:00 AM",
    location: "Henry B. Tippie National Aviation Education Center",
    price: "$35",
    description: "Join Nostalgia & Noise and FK Body for a two-hour experience bringing together fitness, shopping, music, and community.",
    type: "fitness",
    link: "https://posh.vip/e/the-hangar-health-movement-music-community?u=halstonyerxa&_t=mvvmxkgr&os=ios&src=event_page&utm_source=ig&utm_medium=social&utm_content=link_in_bio&fbclid=PAdGRleAVdjw5leHRuA2FlbQIxMQBwZG9mAmZkaWQWUR0JL85vp8NM_PuyMPgiX6JETSfKDnNydGMGYXBwX2lkDzEyNDAyNDU3NDI4NzQxNAABpw8x3G4O3D2_Io_GNWYNqVbUphcCMDC7fyxzHFCA6PRCOfVkGS6CL_jih2qV_aem_72pRStI2Sxpcv2SmUcO-SQ"
  },
  {
    date: "SAT, NOV 14",
    title: "Bell Haus x Totally TK: Keeping It P",
    category: "PILATES",
    time: "11:00 AM",
    location: "Cottonwood Park",
    price: "$45",
    description: "Pilates, pizza, and Prosecco! Enjoy a Pilates session in the park followed by pizza and Prosecco with your girls.",
    type: "pilates",
    link: "https://luma.com/eoqfle7k?fbclid=PAdGRleAVdkJRleHRuA2FlbQIxMQBwZG9mAmZkaWQWUR2C7vqAwnx3tz9uei3Gh2YhnB0ao3NydGMGYXBwX2lkDzEyNDAyNDU3NDI4NzQxNAABp1W0zFkBVTrvMZPx4y1pAlcYzcGLxIVDR0krZ_1TQrrhlg2C5JN9CfJVJ-pe_aem_UQgJVlFKZNOwERGrc-j5bQ&utm_content=link_in_bio&utm_id=97760_v0_s00_e0_tv3&utm_medium=social&utm_source=ig"
  },
  {
    date: "SAT, NOV 14",
    title: "Girls New to North Dallas: Pilates & Besties",
    category: "PILATES",
    time: "10:00 AM",
    location: "AC Hotel Dallas Frisco",
    price: "$35",
    description: "Meet new friends through a 45-minute Pilates class, guided speed friending, and a sound bath led by Lululemon brand ambassador Sarah Shiplett.",
    type: "pilates",
    link: "https://sweatpals.com/event/pilates-besties-fbb4a?utm_source=host_05742dc4-7f62-4f3c-adfb-54256dbaf012&utm_medium=shared_link&utm_campaign=event_share_231f607f-b464-4fac-bc8f-077e25e77654&utm_content=link_in_bio&fbclid=PAdGRleAVdkrBleHRuA2FlbQExAHBkb2YCZmRpZBZRHdLPClrYuxpNASCMdWZoh7faYgxqc3J0YwZhcHBfaWQPMTI0MDI0NTc0Mjg3NDE0AAGn2CoEGYhvpbRsgMTXdXo_yBxWTfw0G7gr2Ao8oBbmfHx6PEmTVD1ehqcdyW4_aem_XXDd3_KlN5GdHgm_G4KFQg"
  },
  {
    date: "SAT, NOV 14",
    title: "She Club Studio: Tee'd Up with She Club",
    category: "FITNESS",
    time: "11:00 AM",
    location: "Carrollton, TX",
    price: "$53.64",
    description: "Enjoy a social golf experience featuring golf instruction and an opportunity to connect with other women.",
    type: "fitness",
    link: "https://posh.vip/e/teed-up-with-she-club-2?utm_source=ig&utm_medium=social&utm_content=link_in_bio&fbclid=PAdGRleAVdlDxleHRuA2FlbQIxMQBwZG9mAmZkaWQWURdxqGMEKKH33aZ17-HFCD7JUwSgnNydGMGYXBwX2lkDzEyNDAyNDU3NDI4NzQxNAABp6UQcRyTXCi61bdhWGk5O3M0pgs1AcitV_YgKcv9frcXIErSrmi4sCrjI3RZ_aem_B0lBgeizFvfcs4PB0zSssw"
  },
  {
    date: "SAT, NOV 14",
    title: "Amani Social Club: Pilates in the Park",
    category: "PILATES",
    time: "10:30 AM",
    location: "Cameron Park",
    price: "FREE",
    description: "Enjoy a Pilates workout, interactive wellness stations, photo opportunities, refreshing drinks, and snacks.",
    type: "pilates",
    link: "https://www.eventbrite.com/e/pilates-in-the-park-amanipilates-tickets-2003215822450?aff=oddtdtcreator&utm_source=ig&utm_medium=social&utm_content=link_in_bio&fbclid=PAdGRleAVdmcpleHRuA2FlbQIxMQBwZG9mAmZkaWQWUR3CEScIBy-Zv2qa8bTKNPaNuCQAnXNydGMGYXBwX2lkDzEyNDAyNDU3NDI4NzQxNAABp6g_rvhLwnoDQ3JPPxO4C6MFBRp4BFQO02FUesG0WL8ZoOE2FijahRB3ug4h_aem__oObgK17X687_1NRiaOy3A"
  },
  {
    date: "SAT, NOV 14",
    title: "IICE Fitness x Just Call Me Ma: Mob Tour",
    category: "FITNESS",
    time: "10:30 AM",
    location: "SEE EVENT DETAILS",
    price: "$50",
    description: "Catch another opportunity to join the Mob Tour with Ma Takecover and the IICE Fitness community.",
    type: "fitness",
    link: "https://iicefitness.brandbot-checkout.com/ma-advance-booking.html?utm_source=ig&utm_medium=social&utm_content=link_in_bio&fbclid=PAdGRleAVdm4hleHRuA2FlbQIxMQBwZG9mAmZkaWQWUR2EKrOtAj3o3peXtkHStQPW9rUzvXNydGMGYXBwX2lkDzEyNDAyNDU3NDI4NzQxNAABpxvPO9sZTBK57od56NraUQNomq4dXOsnM05Ew4dBLptxGsYMExp63A5o6U2m_aem__94DaKSRz4zxFF8CwWo7bw"
  },

  /* SUNDAY */
  {
    date: "SUN, NOV 15",
    title: "Faith in Motion Run Club: 3.4 Mile Route",
    category: "RUN",
    time: "8:00 AM",
    location: "Arlington, TX",
    price: "FREE",
    description: "Start your Sunday with a 3.4-mile community run followed by Faith Fueled Coffee.",
    type: "run",
    link: "https://www.instagram.com/faithinmotion_runclub?exln=eXg3Y3diYWp4MGlt"
  },
  {
    date: "SUN, NOV 15",
    title: "Dallas Hill Sprints",
    category: "RUN",
    time: "9:00 AM",
    location: "1210 Hutchins Ave, Dallas, TX",
    price: "FREE",
    description: "Get your weekend workout in with a free community hill sprint session in Dallas.",
    type: "run",
    link: "https://www.instagram.com/jonathanarrington_over50fitnes?psln=MWYwbDE1eTRsN3Q1Mg=="
  },
  {
    date: "SUN, NOV 15",
    title: "Corporate Athletic HQ: Stadium Sweat at the Cotton Bowl",
    category: "FITNESS",
    time: "9:00 AM",
    location: "Cotton Bowl Stadium, Dallas",
    price: "FREE",
    description: "Take part in a free HIIT workout on the iconic Cotton Bowl field, followed by a vendor village, goodies, and community.",
    type: "fitness",
    link: "https://www.eventbrite.com/e/stadium-sweat-at-the-cotton-bowl-tickets-1999311819472?aff=ebdsshcopyurl&utm-campaign=social&utm-content=attendeeshare&utm-medium=discovery&utm-source=cp&utm-term=listing&utm_source=ig&utm_medium=social&utm_content=link_in_bio&fbclid=PAdGRleAVdlQJleHRuA2FlbQExAHBkb2YCZmRpZBZRHU6UUuZ1R-KSvyFTZWTb_FCITTgZc3J0YwZhcHBfaWQPMTI0MDI0NTc0Mjg3NDE0AAGnnK4y-lJfyaLyOHJdbcYncPEYGvtKbBiQKATjtUVJTCy45aR59TUycE6yp_0_aem_XXDd3_KlN5GdHgm_G4KFQg"
  },
  {
    date: "SUN, NOV 15",
    title: "Soulcial Reset",
    category: "FITNESS",
    time: "11:00 AM",
    location: "Epic Central, Grand Prairie",
    price: "$10",
    description: "A full wellness experience featuring a 5K race, Pilates, HIIT, HOKA shoe demos, a glitter bar, cold plunge and recovery, fitness challenges, cash prizes, local brands, music, and more.",
    type: "fitness",
    link: "https://sweatpals.com/event/soulcial-reset/2026-11-15?utm_source=host_499da15d-178d-40ae-9309-459330029327&utm_medium=shared_link&utm_campaign=event_share_789243c1-cba4-4857-939e-c25ce16e70f1&utm_content=link_in_bio&fbclid=PAdGRleAVdlrpleHRuA2FlbQExAHBkb2YCZmRpZBZRHTzQ2A1s7GfhNhquy_-v_x4KfDMrc3J0YwZhcHBfaWQPMTI0MDI0NTc0Mjg3NDE0AAGn8vl4AWmDNuVNu-jI6beQcT1IETDz5tfzikFRhQUYAHum2FK0hZIdTSFX3t8_aem_XXDd3_KlN5GdHgm_G4KFQg"
  },
  {
    date: "SUN, NOV 15",
    title: "Amani Social Club: Pilates in the Park",
    category: "PILATES",
    time: "2:00 PM",
    location: "Cameron Park",
    price: "FREE",
    description: "Enjoy an afternoon Pilates workout, interactive wellness stations, photo opportunities, refreshing drinks, and snacks.",
    type: "pilates",
    link: "https://www.eventbrite.com/e/pilates-in-the-park-amanipilates-tickets-2003215822450?aff=oddtdtcreator&utm_source=ig&utm_medium=social&utm_content=link_in_bio&fbclid=PAdGRleAVdmcpleHRuA2FlbQIxMQBwZG9mAmZkaWQWUR3CEScIBy-Zv2qa8bTKNPaNuCQAnXNydGMGYXBwX2lkDzEyNDAyNDU3NDI4NzQxNAABp6g_rvhLwnoDQ3JPPxO4C6MFBRp4BFQO02FUesG0WL8ZoOE2FijahRB3ug4h_aem__oObgK17X687_1NRiaOy3A"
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
