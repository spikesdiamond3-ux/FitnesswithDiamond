
const events = [
  /* MONDAY, NOVEMBER 30 */
  {
    date: "MON, NOV 30",
    title: "Mama & Me Yogalates",
    category: "PILATES",
    time: "9:15 AM",
    location: "Cheeky Monkeys, Plano, TX",
    price: "$30",
    description: "A movement experience for moms, grandmas, caregivers, and anyone who wants to move with their little one and connect with other women. Class packs are also available.",
    type: "pilates",
    link: "https://www.motheringwithgrace.org/offerings/mama-me-yogalates-cheeky-monkeys"
  },
  {
    date: "MON, NOV 30",
    title: "Outdoor Yoga with ReadySetFlow",
    category: "YOGA",
    time: "6:00 PM",
    location: "Halperin Park",
    price: "FREE",
    description: "Enjoy an outdoor community yoga flow at Halperin Park.",
    type: "yoga",
    link: "https://www.eventbrite.com/e/lets-flow-yoga-for-all-with-readysetflow-at-halperin-park-tickets-2005224304875?aff=ebdssbdestsearch&dsrp_sid=a9ae969c-32d4-4d00-9cca-af3cbf689ed0&dsrp_item_id=2005224321926"
  },
  {
    date: "MON, NOV 30",
    title: "Bfit Cardio Dance",
    category: "FITNESS",
    time: "7:00 PM",
    location: "Farmers Branch, TX",
    price: "$10",
    description: "Get moving with an energetic cardio dance class.",
    type: "fitness",
    link: "https://bfitcardiodance.com/?utm_source=ig&utm_medium=social&utm_content=link_in_bio&fbclid=PAdGRleAV5KVZleHRuA2FlbQIxMQBwZG9mAmZkaWQWUTLbXsLU1DoQrZdWkkUnHXFjuip20HNydGMGYXBwX2lkDzEyNDAyNDU3NDI4NzQxNAABp9huL6hpIXvzuqWAPQRKryQ9dKl6bj_XpvTZM6DzVu9W95PZHFiSXmWEBGxX_aem_61Wox5G4ZHBTPK9JP5KquQ"
  },

  /* TUESDAY, DECEMBER 1 */
  {
    date: "TUE, DEC 1",
    title: "Revival Run Club: Run & Worship",
    category: "RUN",
    time: "6:45 PM",
    location: "So Icy",
    price: "FREE",
    description: "Come together for fellowship, a warm-up, prayer, a community run, and worship.",
    type: "run",
    link: "https://www.instagram.com/revival_run_club?cnvx=bTBpeTNhMTEwbHFm"
  },

  /* WEDNESDAY, DECEMBER 2 */
  {
    date: "WED, DEC 2",
    title: "The DEC Network Pickleball Classic",
    category: "FITNESS",
    time: "4:30 PM",
    location: "Farmers Branch, TX",
    price: "SEE EVENT DETAILS",
    description: "An afternoon of networking, pickleball, food, and drinks. All proceeds directly benefit entrepreneurs and their success in DFW. Pricing varies by tournament participation and sponsorship level.",
    type: "fitness",
    link: "https://www.zeffy.com/en-US/ticketing/the-dec-network-pickleball-classic-2026?utm_source=ig&utm_medium=social&utm_content=link_in_bio&fbclid=PAdGRleAV5HuNleHRuA2FlbQIxMQBwZG9mAmZkaWQWUTKVhqLEmwOsp1fZ0tmlNVmbsYqC3nNydGMGYXBwX2lkDzEyNDAyNDU3NDI4NzQxNAABpwLirMrglz9Q56T_ILrPvwXKuEGjn0KPEflUOcXJtodCYNLat-SluFgQ4hTk_aem_nq5GrK7G76FlUlGnyTJ83w"
  },

  /* THURSDAY, DECEMBER 3 */
  {
    date: "THU, DEC 3",
    title: "Latin Fusion Dance Class with BCC & Company",
    category: "FITNESS",
    time: "6:30 PM",
    location: "Kumbala Dance Studio",
    price: "$20",
    description: "Celebrate Carlos's birthday with a Latin Fusion dance class. Single classes and class packs are available.",
    type: "fitness",
    link: "https://www.bccandcompany.com/event-list"
  },
  {
    date: "THU, DEC 3",
    title: "Root to Rise: Kemetic Yoga Series",
    category: "YOGA",
    time: "6:30 PM",
    location: "South Dallas Culture Center",
    price: "DONATION-BASED",
    description: "Explore ancient practices and strong roots through Kemetic Yoga sessions designed to restore balance to the inner and outer world. Donations support Roots to Wellness programs focused on food justice, mental health, and economic development.",
    type: "yoga",
    link: "https://www.eventbrite.com/e/root-rise-kemetic-yoga-with-ali-1st-thursdays-sept-may-tickets-1996762178427?aff=oddtdtcreator&keep_tld=true"
},

  /* FRIDAY, DECEMBER 4 */
  {
    date: "FRI, DEC 4",
    title: "Ugly Christmas Sweater: December Sweatiest Hour",
    category: "FITNESS",
    time: "6:00 PM",
    location: "Carrollton, TX",
    price: "FREE",
    description: "Celebrate the holiday season with Adaptive Training Foundation's Ugly Christmas Sweater Party featuring a live DJ.",
    type: "fitness",
    link: "https://www.eventbrite.com/e/ugly-christmas-sweater-december-sweatiest-hour-tickets-2004738833818?aff=ebdssbdestsearch&dsrp_sid=37991b42-f544-4541-b5d9-5a529fe05e0a&dsrp_item_id=2004738833818"
  },

  /* SATURDAY, DECEMBER 5 */
  {
    date: "SAT, DEC 5",
    title: "Built 4 IT x lululemon: Run & Yoga",
    category: "FITNESS",
    time: "7:00 AM",
    location: "Prosper, TX",
    price: "$10",
    description: "A community run and yoga experience featuring lululemon gifts, a live DJ, wellness vendors, coffee, and a bounce house for kids. All proceeds support the Toliver Family Foundation.",
    type: "fitness",
    link: "https://www.heylo.com/event/-P6K2oujPq2iV0FfZqVq?inviteId=zBAOgTUM&utm_source=ig&utm_medium=social&utm_content=link_in_bio&fbclid=PAdGRleAV4ZYtleHRuA2FlbQIxMQBwZG9mAmZkaWQWUTJiQeGQ-pC2fvVD7BLg8sTZAgcws3NydGMGYXBwX2lkDzEyNDAyNDU3NDI4NzQxNAABp4o1kCCuXe-bovsUW-Ztsas9zXVAMI9V0wurqYM3ns76siekBIlgNudCzM2R_aem_6eBnGJRC2i-SSu0ZM37WrA"
  },
  {
    date: "SAT, DEC 5",
    title: "12 Days of Christmas Workout",
    category: "FITNESS",
    time: "8:30 AM",
    location: "Galleria Mall, Dallas, TX",
    price: "FREE",
    description: "A family-friendly fitness experience led by lululemon brand ambassador Katie Cook. Enjoy inclusive fitness festivities for ages 5–95 and giveaways from the North Pole.",
    type: "fitness",
    link: "https://www.eventbrite.ca/e/12-days-of-christmas-workout-tickets-2004586813120?utm-campaign=social&utm-content=attendeeshare&utm-medium=discovery&utm-term=listing&utm-source=wsa&aff=ebdsshwebmobile&utm_source=ig&utm_medium=social&utm_content=link_in_bio&fbclid=PAdGRleAV4ZE1leHRuA2FlbQIxMQBwZG9mAmZkaWQWUTKyw7KcQ7oaJ702nyXc6FGVQEQhBnNydGMGYXBwX2lkDzEyNDAyNDU3NDI4NzQxNAABp6srfhUW7j5n9H7KcoCq96FVUx1t8doC3UyQYgyqm7fv0sjHU9VV78U0CSwK_aem_nzM-YsRk38bFoGGl3e2KhQ"
  },
  {
    date: "SAT, DEC 5",
    title: "Beginner Latin Fusion Dance Class",
    category: "FITNESS",
    time: "8:45 AM",
    location: "Kumbala Dance Studio",
    price: "$20",
    description: "Learn the fundamentals of Latin Fusion dance with BCC & Company. Single classes and class packs are available.",
    type: "fitness",
    link: "https://www.bccandcompany.com/event-list"
  },
  {
    date: "SAT, DEC 5",
    title: "Trap & Burn: Core & Culture",
    category: "FITNESS",
    time: "9:00 AM",
    location: "1512 Edison St, Dallas, TX",
    price: "$17.34",
    description: "A high-energy experience combining strength training, Pilates, and trap music. Featuring IV hydration vendors, meal prep vendors, and additional surprises.",
    type: "fitness",
    link: "https://www.gatekeepers.app/events/trap-and-burn?fbclid=PAVERFWAV4YL9leHRuA2FlbQIxMABwZG9mAmZkaWQWUTL4EptpXt7neY8nL5AlWkNuvB_ianNydGMGYXBwX2lkDzEyNDAyNDU3NDI4NzQxNAABp2v9XHIj152SKdVjOGXrGNHvcfYy7NN3QLtDuxlBE5rnAJ9E2sVHVx5zoKpW_aem_56OZFhsHC_F6hSSc7P6Xxw"
  },
  {
    date: "SAT, DEC 5",
    title: "Breathe & Brew: R&B Yoga & Pilates",
    category: "PILATES",
    time: "9:00 AM",
    location: "Reunion Tower, Dallas, TX",
    price: "$65",
    description: "Enjoy R&B yoga and Pilates with a live R&B DJ, local vendors, and a complimentary mimosa after class.",
    type: "pilates",
    link: "https://sweatpals.com/event/breathe-brew-dallas-edition?utm_source=user_share_fe07ef23-1310-4245-82df-c5d1687e5fe9&utm_medium=shared_link&utm_campaign=event_share&utm_content=link_in_bio&fbclid=PAdGRleAV5EzBleHRuA2FlbQIxMQBwZG9mAmZkaWQWUTLr8dXKyregoprm4rB_eAc9XVl1InNydGMGYXBwX2lkDzEyNDAyNDU3NDI4NzQxNAABp1jd40j0n80wA52CY0diF7aOkYedcAWKiZMNNpiKvKBiUi96C7-NpjRsAxRV_aem_2MVrAaPJhgVQ-Eo8hWW-xg"
  },
  {
    date: "SAT, DEC 5",
    title: "Ghost Mammoth Community Pickleball",
    category: "FITNESS",
    time: "10:00 AM",
    location: "Garland, TX",
    price: "FREE",
    description: "Join a community pickleball gathering with free play, coffee, and hot chocolate provided.",
    type: "fitness",
    link: "https://www.ghostmammothpbc.com/?utm_source=ig&utm_medium=social&utm_content=link_in_bio&fbclid=PAdGRleAV4YpFleHRuA2FlbQIxMQBwZG9mAmZkaWQWUTIee3hdbd3gh4XvyGInkb0_cjY82XNydGMGYXBwX2lkDzEyNDAyNDU3NDI4NzQxNAABp9pW3wOrKdJlkFvQ41-ylyPRMtG6l1YFprm1aKt_0SUSo-wGEM4cYh3fsHqt_aem_r5DTYGu_l6pNbNHvOi8EiQ"
  },
  {
    date: "SAT, DEC 5",
    title: "Original Chop Shop x Pretty Pace Club",
    category: "RUN",
    time: "11:00 AM",
    location: "Richardson, TX",
    price: "BRING A TOY",
    description: "Join Pretty Pace Club for a community event and support their holiday toy drive by bringing a new, unwrapped toy.",
    type: "run",
    link: "https://www.eventbrite.com/o/the-pretty-pace-club-121318036998?utm_source=ig&utm_medium=social&utm_content=link_in_bio&fbclid=PAdGRleAV5DplleHRuA2FlbQIxMQBwZG9mAmZkaWQWUTIsQXbj1WYTyLsNdFYNOtkXO2aQIXNydGMGYXBwX2lkDzEyNDAyNDU3NDI4NzQxNAABp4ebsUaUggFFUKBl6RjVg1UzQtDZQKEv1aPKppYcZ0wALnAArLkYen9_B3mU_aem_mWr1KFnZdwl4DEbLsfkslA"
  },
  {
    date: "SAT, DEC 5",
    title: "Northshore Trail Hike",
    category: "WELLNESS",
    time: "12:00 PM",
    location: "Northshore Trail",
    price: "FREE",
    description: "Join Black Girl Trail Club for a three-mile community hike.",
    type: "wellness",
    link: "https://posh.vip/e/black-girl-trail-club-northshore-trail-hike"
  },
  {
    date: "SAT, DEC 5",
    title: "Mama & Me Yogalates: Free Community Class",
    category: "PILATES",
    time: "12:00 PM",
    location: "Cheeky Monkeys, Plano, TX",
    price: "FREE",
    description: "A community movement class for moms, grandmas, caregivers, and anyone who wants to move with their little one. Registration and a waiver are required.",
    type: "pilates",
    link: "https://www.motheringwithgrace.org/offerings/mama-me-yogalates-free-community-class?utm_source=ig&utm_medium=social&utm_content=link_in_bio&fbclid=PAdGRleAV5KHZleHRuA2FlbQIxMQBwZG9mAmZkaWQWUTJguRz0ik-LhI-ReMH6HbswJeUEp3NydGMGYXBwX2lkDzEyNDAyNDU3NDI4NzQxNAABpzdWjmRApT7CHvS07Sogzjp-C7Xmqj4Le5vVQfuG8YuJgwT9XZ4Rct8RfPz__aem_ZJEkshL0FiY3R3g2Anln2g"
  },

  /* SUNDAY, DECEMBER 6 */
  {
    date: "SUN, DEC 6",
    title: "Pinkmas Pilates in the Park",
    category: "PILATES",
    time: "9:00 AM",
    location: "Halperin Park, Oak Cliff",
    price: "FREE",
    description: "Enjoy a community Pilates class in the park hosted by Oak Cliff Pilates.",
    type: "pilates",
    link: "https://www.oakcliffpilates.com/events?utm_source=ig&utm_medium=social&utm_content=link_in_bio&fbclid=PAdGRleAV5Ha9leHRuA2FlbQIxMQBwZG9mAmZkaWQWUTJOZWUlbHEjCay6BFlyXYn_E51f33NydGMGYXBwX2lkDzEyNDAyNDU3NDI4NzQxNAABpw0rdjB2ofLaRdO_CKfW0JKbrY3Lc1OiIO_ofbOJ4BCL6j6VV_AO_CVJt6dR_aem_R1JFHcA9gF1ymZFbEDeQTA"
  },
  {
    date: "SUN, DEC 6",
    title: "Arbor Hills Hike",
    category: "WELLNESS",
    time: "11:30 AM",
    location: "Arbor Hills Nature Preserve, Plano, TX",
    price: "FREE",
    description: "Explore the trails with Black Girl Trail Club on a three-mile community hike.",
    type: "wellness",
    link: "https://posh.vip/e/black-girl-trail-club-x-arbor-hills"
  },
  {
    date: "SUN, DEC 6",
    title: "The Pink Country Club: Santa Edition",
    category: "FITNESS",
    time: "12:30 PM",
    location: "PGA Frisco, Frisco, TX",
    price: "$85",
    description: "Enjoy a beginner-friendly golf clinic, professional instruction, range balls, practice access, an elevated social hour, raffle giveaways, and goodie bags. A festive afternoon of golf, games, and holiday fun.",
    type: "fitness",
    link: "https://sweatpals.com/event/the-pink-country-club-pt-2?utm_source=host_09b6b9eb-4211-46de-9983-17655a5c450b&utm_medium=shared_link&utm_campaign=event_share_32e525cf-3b87-4adc-b838-28af7f67bf71&fbclid=PAVERFWAV4Z8BleHRuA2FlbQIxMQBwZG9mAmZkaWQWUTKWmrvIvNnlvm7mFWIV0BK1Ka0wHnNydGMGYXBwX2lkDzEyNDAyNDU3NDI4NzQxNAABp0qonRwqMJEw_saZ9m7Rf-BxeNmhU0m4_5m1b2Zj992q6bHbpjE-7fWE8ytd_aem__TZwR6zioe6bNu77w_QZQA"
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
    filteredEvents = events.filter(event => event.category === "FITNESS");
  }

  if (filter === "wellness") {
    filteredEvents = events.filter(event => event.category === "WELLNESS");
  }

  if (filter === "pilates") {
    filteredEvents = events.filter(event =>
      event.category === "PILATES" || event.type === "yoga"
    );
  }

  if (filter === "run") {
    filteredEvents = events.filter(event =>
      event.category === "RUN" || event.category === "WALK"
    );
  }

  if (filter === "free") {
    filteredEvents = events.filter(event =>
      event.price.toUpperCase() === "FREE"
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

/* Newsletter signup is handled by the Kit link/form embedded in the page. */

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
