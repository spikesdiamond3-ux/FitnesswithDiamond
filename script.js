const events = [

  // MONDAY, DECEMBER 14
  {
    date: "MON, DEC 14",
    title: "Owenwood Farm & Neighbor Space: Senior Chair Yoga",
    category: "WELLNESS",
    time: "10:00 AM",
    location: "Owenwood Farm & Neighbor Space, Dallas",
    price: "FREE",
    description: "Enjoy a senior chair yoga session at Owenwood Farm & Neighbor Space.",
    type: "yoga",
    link: "https://www.owenwood.org/senior-programming"
  },

  // TUESDAY, DECEMBER 15
  {
    date: "TUE, DEC 15",
    title: "Pilates Papi: Noche De Despecho",
    category: "PILATES",
    time: "7:00 PM MAT / 8:00 PM HEATED SCULPT",
    location: "Duncanville, TX",
    price: "$25",
    description: "Celebrate Noche De Despecho with Pilates Papi! Choose a 7 PM mat class or 8 PM heated sculpt. Dress code: Burgundy, red, or black.",
    type: "pilates",
    link: "https://bodypilates.co/services?fbclid=PAVERFWAWL30pleHRuA2FlbQIxMABwZG9mAmZkaWQWUUA0rb6Knhha4w8onlytaXpgcYNYiHNydGMGYXBwX2lkDzEyNDAyNDU3NDI4NzQxNAABp8REl0WZC_K2FIc20WnFKkqoITMGaNvnkS2W_twgfF_6QwykL7prWSOcCh4-_aem_D-qw_NDhVXCDNxVeJ5lqQA"
  },
  {
    date: "TUE, DEC 15",
    title: "Ghost Mammoth: Brewery & Pickleball",
    category: "SPORTS",
    time: "6:00 PM",
    location: "Four Corners Brewery",
    price: "FREE",
    description: "Enjoy an evening of brewery fun, pickleball, and community with Ghost Mammoth.",
    type: "sports",
    link: "https://www.instagram.com/ghostmammoth.pb?evlk=MWNkdnkzNGJhZGl3dA=="
  },

  // WEDNESDAY, DECEMBER 16
  {
    date: "WED, DEC 16",
    title: "Velora Pilates: Aprés Ski Pilates",
    category: "PILATES",
    time: "5:30 PM & 6:30 PM",
    location: "Design District, Dallas",
    price: "$35",
    description: "Enjoy an Aprés Ski-inspired Pilates experience with hot cocoa and other surprises. Single class: $35.",
    type: "pilates",
    link: "https://velorapilates.com/classes/"
  },
  {
    date: "WED, DEC 16",
    title: "Toyota Music Factory: Yoga on the Plaza",
    category: "YOGA",
    time: "6:00 PM",
    location: "Toyota Music Factory, Irving",
    price: "$5 MINIMUM DONATION / $15 SUGGESTED",
    description: "Take a midweek break with an outdoor yoga experience on the plaza. This is a donation-based class.",
    type: "yoga",
    link: "https://www.leclique.net/events"
  },

  // THURSDAY, DECEMBER 17
  {
    date: "THU, DEC 17",
    title: "Oak Cliff Pilates: Happy Hour Pilates & Cocktails",
    category: "PILATES",
    time: "5:00 PM",
    location: "Oak Cliff Pilates",
    price: "$20",
    description: "Enjoy a happy hour Pilates class with cocktails. A fun way to move and unwind!",
    type: "pilates",
    link: "https://app.arketa.co/oakcliffpilates/checkout/67Wiam0Tm3YYFjGgsGEU"
  },
  {
    date: "THU, DEC 17",
    title: "Ghost Mammoth: Dink n Drink",
    category: "SPORTS",
    time: "7:00 PM",
    location: "Ghost Mammoth Pickleball",
    price: "$15 EARLY BIRD / $20",
    description: "Join Ghost Mammoth for social open play featuring prizes, community, and nine courts.",
    type: "sports",
    link: "https://app.courtreserve.com/Online/Events/Details/16898/UCD81QQ16898962?resId=65509588&utm_source=ig&utm_medium=social&utm_content=link_in_bio&fbclid=PAdGRleAWL4mFleHRuA2FlbQIxMQBwZG9mAmZkaWQWUUBQjgEVYsAeMJzVsxBxKHHnZdLzJ3NydGMGYXBwX2lkDzEyNDAyNDU3NDI4NzQxNAABp37PtkgtzvZPX27gLJSkJBhU9PuqBpFBDIQJAMawidRgMiqzlxZSp0xg_sSN_aem_kh9IZF1WoutE6p3s3bbVZg"
  },

  // FRIDAY, DECEMBER 18
  {
    date: "FRI, DEC 18",
    title: "Duallity Fit: Slumber & Sculpt",
    category: "PILATES",
    time: "9:00 PM",
    location: "Connect Studio",
    price: "$30",
    description: "A festive Slumber & Sculpt experience featuring holiday shopping, sweet treats, sips, and giveaways. Dress code: Maroon, black, or white pajamas.",
    type: "pilates",
    link: "https://posh.vip/e/the-slumber-sculpt-experience?utm_source=ig&utm_medium=social&utm_content=link_in_bio&fbclid=PAdGRleAWL0h5leHRuA2FlbQIxMQBwZG9mAmZkaWQWUUD6zuJWCdkbdUfcb1rlOZ8TPPQ1h3NydGMGYXBwX2lkDzEyNDAyNDU3NDI4NzQxNAABp9-Nfd3f2G9qgyqd_gPGksz5vtOeVXVejJ4NwtEJ8R0yPyZrOf9cW8E9yQVD_aem_fesdbLDInTyiPad6gxm3cg"
  },
  {
    date: "FRI, DEC 18",
    title: "Tighten Up with Tiff & Kinetic RX: Beginner Xtreme Hip Hop Step",
    category: "FITNESS",
    time: "7:00 PM",
    location: "Head 2 Toe Fitness Studio",
    price: "$15",
    description: "Try a beginner-friendly Xtreme hip hop step class! Step equipment will be provided.",
    type: "fitness",
    link: "https://www.kneticrx.com/event-details/holiday-szn-beginner-xtreme-hip-hop-step-class"
  },

  // SATURDAY, DECEMBER 19
  {
    date: "SAT, DEC 19",
    title: "Kareno Movement Club: Saturday Morning Sweat",
    category: "FITNESS",
    time: "9:30 AM – 11:10 AM",
    location: "Snyder Park at Turtle Creek, by the Katy Trail",
    price: "FREE",
    description: "Three movement sessions in one morning! Yoga with Kimconnyoga (9:30–10:00 AM), Pilates with Brennahmunson (10:05–10:35 AM), and HIIT with Seandbk (10:40–11:10 AM). Enjoy matcha, coffee, giveaways, and shopping. There is a five-minute break between classes.",
    type: "fitness",
    link: "https://posh.vip/e/kareno-saturday-morning-sweat-free-matcha-and-coffee-pilateshit-giveaways?utm_source=ig&utm_medium=social&utm_content=link_in_bio&fbclid=PAdGRleAWKmXZleHRuA2FlbQIxMQBwZG9mAmZkaWQWUT8bOe6RGjoLcVrMcnTAx6k2QbrAunNydGMGYXBwX2lkDzEyNDAyNDU3NDI4NzQxNAABpxsi_zsOn4ekO90oADSRxLUfHxRuaEzKkIsJwtRm7yXI4P-p_sT3xct9kSj9_aem_WmEwuiApXSLkReSF1megnQ"
  },
  {
    date: "SAT, DEC 19",
    title: "The Sexy Walk Club: Christmas Sexy Walk",
    category: "WALK",
    time: "11:00 AM",
    location: "White Rock Lake",
    price: "FREE",
    description: "Celebrate the holidays with a festive community walk! Wear your favorite Christmas colors, enjoy breakfast treats, and bring a new, unwrapped toy to donate.",
    type: "run",
    link: "https://partiful.com/e/T6XcWO6jXx6CDivOkIHz?utm_source=ig&utm_medium=social&utm_content=link_in_bio&fbclid=PAdGRleAWKnCdleHRuA2FlbQIxMQBwZG9mAmZkaWQWUT-Df_OSWcl6bCnG78jahKt3trobQXNydGMGYXBwX2lkDzEyNDAyNDU3NDI4NzQxNAABp8eIaXuvZJd1y-kdV_bsviDR4cjMnCA9KTdeUbpsqjzpOWBhtj4AaUqvARc-_aem_ZmFrZWR1bW15MTZieXRlcw"
  },
  {
    date: "SAT, DEC 19",
    title: "Train with Cheeks: Merry Cheekmas Boot Camp",
    category: "FITNESS",
    time: "10:00 AM",
    location: "DDD Performance",
    price: "$35",
    description: "Get your sweat on at Merry Cheekmas Boot Camp! Dress in red or green for this festive workout.",
    type: "fitness",
    link: "https://checkout.square.site/merchant/MLN9JDYJRY40Y/checkout/QIMYQTVDTH764G6UZ4TUOX3B?src=sheet&utm_source=ig&utm_medium=social&utm_content=link_in_bio&fbclid=PAdGRleAWL4BlleHRuA2FlbQIxMQBwZG9mAmZkaWQWUUB29urlln3P5Pgsr2SWJoPNTXzjknNydGMGYXBwX2lkDzEyNDAyNDU3NDI4NzQxNAABp21w-BFbAe-L75J5leec4ZTm-2WgyYG0W7HcFx673VQGTRRjgswesw9bvgRT_aem_GH2tmaw7DB8nkQbXPAM0xA"
  },
  {
    date: "SAT, DEC 19",
    title: "Sorelle Pilates x Fay Coffee Co: Candlelight Pilates",
    category: "PILATES",
    time: "2:00 PM",
    location: "Dallas, TX",
    price: "$50",
    description: "Experience candlelight Pilates with a live harp performance, matcha, caviar, and espresso martinis.",
    type: "pilates",
    link: "https://events.humanitix.com/candlelight-pilates-dktxudhl/tickets?utm_source=ig&utm_medium=social&utm_content=link_in_bio&fbclid=PAdGRleAWL439leHRuA2FlbQIxMQBwZG9mAmZkaWQWUUC3iAuitPbLt-DkgIaLb9ZxwoAVnHNydGMGYXBwX2lkDzEyNDAyNDU3NDI4NzQxNAABp1Pmt1LSibI5JYfNUux6RzZ7HGEnJrxquNg9EqeXZPqAYGzPVpkbmuNfY7QG_aem_cMYDKPndtmTygIsprPMGCw&utm_id=97760_v0_s00_e0_tv3"
  },
  {
    date: "SAT, DEC 19",
    title: "Duallity Fit: The Slow Melt Mistletoe Mocha",
    category: "PILATES",
    time: "2:30 PM",
    location: "Dallas, TX",
    price: "$24.99",
    description: "Enjoy hot Pilates, Christmas R&B, and something sweet to sip on. Dress code: 50 Shapes of Chocolate.",
    type: "pilates",
    link: "https://posh.vip/e/the-slow-melt-mistletoe-mocha?utm_source=ig&utm_medium=social&utm_content=link_in_bio&fbclid=PAdGRleAWL5c5leHRuA2FlbQIxMQBwZG9mAmZkaWQWUUAEyb4059_kH936zTL-7nPjNjM_p3NydGMGYXBwX2lkDzEyNDAyNDU3NDI4NzQxNAABpwaXtoV_UBGMBy676g6DX4C4ULxU2rXNiNNrFjdUI-VYQHHRSJBtw_DodD82_aem_E2kiRodViBXUBQ_r0tyF6g"
  },
  {
    date: "SAT, DEC 19",
    title: "The Balancing Place: Adulting Is a Scam",
    category: "WALK",
    time: "10:00 AM",
    location: "Addison LaLa Cafe",
    price: "FREE",
    description: "Meet up and walk with The Balancing Place! Complimentary drinks will be available for the first 20 attendees.",
    type: "run",
    link: "https://form.jotform.com/263154825780058?utm_source=ig&utm_medium=social&utm_content=link_in_bio&fbclid=PAdGRleAWL6V1leHRuA2FlbQIxMQBwZG9mAmZkaWQWUUBuVzPHTQieqaaK9G-o8x5Qjh51EXNydGMGYXBwX2lkDzEyNDAyNDU3NDI4NzQxNAABp2-8nB145jHcftp8vhXliQT41SxyWSROZGRQc72K9X5EPLsE8zFj45M9E6Pj_aem_XPWvzsFr01B2ne5N-s9-IA&utm_id=97760_v0_s00_e0_tv3"
  },
  {
    date: "SAT, DEC 19",
    title: "Polk Fit: Chose Collective 5K Holiday Run, Walk & Toy Drive",
    category: "RUN",
    time: "10:00 AM",
    location: "Duncanville, TX",
    price: "$25",
    description: "Celebrate the season with a 5K holiday run, walk, and toy drive hosted by Polk Fit.",
    type: "run",
    link: "https://linktr.ee/Polkfit?fbclid=PAdGRleAWL6qdleHRuA2FlbQIxMQBzcnRjBmFwcF9pZA8xMjQwMjQ1NzQyODc0MTQAAacybJQDhXcOjjhWeUufXEMrJREJXE_B4SiwJVU3-UnDUZd8WQVpz8h1Bt_h5Q_aem_8afYcwFNlMagZUFoIhBphg&utm_content=link_in_bio&utm_medium=social&utm_source=ig"
  },
  {
    date: "SAT, DEC 19",
    title: "Girl Breathe: Stretch & Surrender",
    category: "WELLNESS",
    time: "6:00 PM",
    location: "Dallas, TX",
    price: "$30",
    description: "A restorative evening featuring gentle movement, breathwork, scripture, worship, journaling, prayer, and sisterhood.",
    type: "yoga",
    link: "https://www.girlbreathe.org/experiences?utm_source=ig&utm_medium=social&utm_content=link_in_bio&fbclid=PAdGRleAWL7GFleHRuA2FlbQIxMQBwZG9mAmZkaWQWUUAYbHzLZAFKrTGzl8w5XxVQ76JFIHNydGMGYXBwX2lkDzEyNDAyNDU3NDI4NzQxNAABp3Okg5kqL-g_kG-O_SFe7EU4SPn6SywmAVWxPjW6cWoiH__E7XkF38jsHWzC_aem_XU16_GYPWAbuLTOKkcg8_g"
  },
  {
    date: "SAT, DEC 19",
    title: "Yogazama: Fleece Navidad",
    category: "YOGA",
    time: "10:30 AM",
    location: "Dallas, TX",
    price: "$29",
    description: "Join the annual Fleece Navidad co-taught yoga class! Bring one coat or blanket to donate.",
    type: "yoga",
    link: "https://yogazama.marianatools.com/?_mt=%2F"
  },

  // SUNDAY, DECEMBER 20
  {
    date: "SUN, DEC 20",
    title: "Saddle Up: Holiday Hoedown",
    category: "FITNESS",
    time: "4:00 PM",
    location: "Main Event, Lewisville, TX",
    price: "$13.54",
    description: "Saddle up for a festive holiday line dance party!",
    type: "fitness",
    link: "https://www.eventbrite.com/e/holiday-hoedown-saddle-up-sundaze-main-event-tickets-2005508196001?utm_source=ig&utm_medium=social&utm_content=link_in_bio&fbclid=PAdGRleAWKmcxleHRuA2FlbQIxMQBwZG9mAmZkaWQWUT_9l4EubnQd2d9xLEXBwGOHz6T_JXNydGMGYXBwX2lkDzEyNDAyNDU3NDI4NzQxNAABp-uEJh3Xr97mz3IvDlogZppOUaZv_llVNtgTZD2JgiQR_K38jLZBWabAgcv3_aem_-PF80GFXgNKbP73pGgdgNg"
  },
  {
    date: "SUN, DEC 20",
    title: "Coffee and Run Club: Ugly Sweater Run",
    category: "RUN",
    time: "10:00 AM",
    location: "Fort Worth, TX",
    price: "FREE",
    description: "Join a festive 5K run, jog, or walk featuring a HOKA shoe demo, ugly sweater contest, live DJ, coffee, wellness vendors, and holiday giveaways.",
    type: "run",
    link: "https://coffeeandrunleclub.com/?utm_source=ig&utm_medium=social&utm_content=link_in_bio&fbclid=PAdGRleAWKm0hleHRuA2FlbQIxMQBwZG9mAmZkaWQWUT-zW7GXiw1zpnRXUGfKHp1IgH7FUXNydGMGYXBwX2lkDzEyNDAyNDU3NDI4NzQxNAABp2-Gmkp4S_6gKq9ct9CWKgrsyMqdop7owjENDBK4NGgL2Gd5eW9lXMzAEB5u_aem_eW2Rx2i1l5sgFTS_OMk4_w"
  },
  {
    date: "SUN, DEC 20",
    title: "Her Holy Pursuit: Serve & Sip Pickleball Round 2",
    category: "SPORTS",
    time: "3:00 PM",
    location: "Dallas-Fort Worth, TX",
    price: "$21.05",
    description: "Connect with Christian women for another round of pickleball, community, and fun.",
    type: "sports",
    link: "https://www.eventbrite.com/e/pickleball-with-christian-women-dfw-round-two-tickets-2006454470333?keep_tld=true"
  },
  {
    date: "SUN, DEC 20",
    title: "Studio Body: Body Pilates 1-Year Anniversary Party",
    category: "WELLNESS",
    time: "3:00 PM",
    location: "Ballroom Surge Event Space",
    price: "SEE EVENT DETAILS",
    description: "Celebrate Studio Body's one-year anniversary with food, drinks, music, and giveaways. Dress code: Shades of Nude.",
    type: "pilates",
    link: "https://www.instagram.com/studio.body?evlk=ZHN3Y3gyM2l2ejdq"
  }

];

/* ---------------------------------
   RENDER EVENTS
--------------------------------- */

const eventGrid = document.getElementById("event-grid");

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
