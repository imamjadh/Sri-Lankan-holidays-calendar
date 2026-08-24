(function () {
  const canvas = document.getElementById("stars");
  if (!canvas) return;

  const ctx = canvas.getContext("2d");
  let stars = [];

  function resize() {
    canvas.width = window.innerWidth;
    canvas.height = document.body.scrollHeight;
    const count = Math.floor((canvas.width * canvas.height) / 9000);

    stars = Array.from({ length: count }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 1.1 + 0.2,
      a: Math.random(),
      speed: Math.random() * 0.015 + 0.003,
    }));
  }

  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    stars.forEach((star) => {
      star.a += star.speed;
      const op = ((Math.sin(star.a) + 1) / 2) * 0.7 + 0.15;

      ctx.beginPath();
      ctx.arc(star.x, star.y, star.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(243,234,216,${op})`;
      ctx.fill();
    });

    requestAnimationFrame(draw);
  }

  window.addEventListener("resize", resize);
  resize();
  draw();
})();

const icons = {
  lamp: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2v3"/><path d="M5 9c0-2.5 3-4 7-4s7 1.5 7 4-3 4-7 4-7-1.5-7-4Z"/><path d="M7 11c0 4 2 7 5 9 3-2 5-5 5-9"/></svg>`,
  pot: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4 10h16"/><path d="M5 10l1.5 8a2 2 0 0 0 2 1.7h7a2 2 0 0 0 2-1.7L19 10"/><path d="M9 10V7a3 3 0 0 1 6 0v3"/><path d="M9 4c0-1 1-2 1-2M14 4c0-1 1-2 1-2"/></svg>`,
  moon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M20 15.5A8.5 8.5 0 0 1 8.5 4a7 7 0 1 0 11.5 11.5Z"/></svg>`,
  sun: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><circle cx="12" cy="12" r="4.5"/><path d="M12 2v2.5M12 19.5V22M4.2 4.2l1.8 1.8M18 18l1.8 1.8M2 12h2.5M19.5 12H22M4.2 19.8 6 18M18 6l1.8-1.8"/></svg>`,
  diya: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3c1 2-1 3-1 4a1.5 1.5 0 0 0 3 0"/><path d="M3 14c2-1 5-1.5 9-1.5s7 .5 9 1.5c-1 3-4 5-9 5s-8-2-9-5Z"/></svg>`,
  star: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"><path d="M12 2l2.2 6.8H21l-5.6 4.2L17.6 20 12 15.8 6.4 20l2.2-7-5.6-4.2h6.8Z"/></svg>`,
  flag: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M5 21V4"/><path d="M5 4h13l-2 4 2 4H5"/></svg>`,
  trident: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v18"/><path d="M7 4v4a5 5 0 0 0 10 0V4"/><path d="M4 6c0 4 3 7 8 7s8-3 8-7"/><path d="M9 21h6"/></svg>`,
  crescent: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M18.5 15.5A7 7 0 0 1 9 6a8 8 0 1 0 9.5 9.5Z"/><path d="M17.5 5.5l.8 1.7 1.7.3-1.2 1.3.3 1.8-1.6-.9-1.6.9.3-1.8L15 7.5l1.7-.3Z"/></svg>`,
  cross: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v18"/><path d="M7 8h10"/></svg>`,
  workers: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20h16"/><path d="M7 20v-6"/><path d="M17 20v-6"/><path d="M6 10h12"/><path d="M8 10l1-5h6l1 5"/><path d="M10 5V3h4v2"/></svg>`,
  stupa: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v3"/><path d="M9 6h6"/><path d="M8 10a4 4 0 0 1 8 0"/><path d="M6 17a6 6 0 0 1 12 0"/><path d="M4 20h16"/><path d="M7 17h10"/></svg>`,
};

const poyaSubCategories = {
  "Duruthu Full Moon Poya Day": "major-poya",
  "Navam Full Moon Poya Day": "monthly-poya",
  "Medin Full Moon Poya Day": "monthly-poya",
  "Bak Full Moon Poya Day": "major-poya",
  "Vesak Full Moon Poya Day": "vesak-poson",
  "Day Following Vesak Full Moon Poya Day": "vesak-poson",
  "Poson Full Moon Poya Day": "vesak-poson",
  "Esala Full Moon Poya Day": "major-poya",
  "Nikini Full Moon Poya Day": "monthly-poya",
  "Binara Full Moon Poya Day": "monthly-poya",
  "Vap Full Moon Poya Day": "major-poya",
  "Il Full Moon Poya Day": "monthly-poya",
  "Ill Full Moon Poya Day": "monthly-poya",
  "Unduvap Full Moon Poya Day": "major-poya",
};

const holidayMeta = {
  "Tamil Thai Pongal Day": {
    icon: "sun",
    accent: "#3E7C74",
    category: "hindu",
    blurb: "Tamil harvest festival giving thanks to the Sun.",
  },
  "Independence Day": {
    icon: "flag",
    accent: "#345995",
    category: "national",
    blurb: "Sri Lanka marks independence from British rule in 1948.",
  },
  "Maha Shivarathri Day": {
    icon: "trident",
    accent: "#5A3E85",
    category: "hindu",
    blurb: "A Hindu festival honouring Lord Shiva.",
  },
  "Id-Ul-Fitre": {
    icon: "crescent",
    accent: "#2F7D57",
    category: "islamic",
    blurb: "The festival ending the month of Ramadan.",
  },
  "Good Friday": {
    icon: "cross",
    accent: "#4C6E8C",
    category: "christian",
    blurb:
      "A Christian observance remembering the crucifixion of Jesus Christ.",
  },
  "Day Prior to Sinhala & Tamil New Year Day": {
    icon: "pot",
    accent: "#E8703A",
    category: "national",
    blurb: "The preparation day before Sinhala and Tamil New Year.",
  },
  "Sinhala & Tamil New Year Day": {
    icon: "pot",
    accent: "#E8703A",
    category: "national",
    blurb: "Traditional New Year for Sinhala and Tamil communities.",
  },
  "May Day": {
    icon: "workers",
    accent: "#A23E48",
    category: "national",
    blurb: "International Workers Day.",
  },
  "Id-Ul-Alha": {
    icon: "crescent",
    accent: "#2F7D57",
    category: "islamic",
    blurb: "The Festival of Sacrifice in the Islamic calendar.",
  },
  "Deepavali Festival Day": {
    icon: "diya",
    accent: "#C08A2E",
    category: "hindu",
    blurb: "The Hindu festival of lights.",
  },
  "Milad-Un-Nabi": {
    icon: "crescent",
    accent: "#2F7D57",
    category: "islamic",
    blurb: "Commemorates the birth of the Prophet Muhammad.",
  },
  "Christmas Day": {
    icon: "star",
    accent: "#4C6E8C",
    category: "christian",
    blurb: "Christian celebration of the birth of Jesus Christ.",
  },
};

const poyaMeta = {
  icon: "moon",
  accent: "#D9A441",
  category: "buddhist",
  blurb:
    "A Buddhist full moon holiday observed with temple visits, offerings, meditation, and religious programs.",
};

const holidays = [
  ["2026-08-26", "Milad-Un-Nabi", "public"],
  ["2026-08-27", "Nikini Full Moon Poya Day", "poya"],
  ["2026-09-26", "Binara Full Moon Poya Day", "poya"],
  ["2026-10-25", "Vap Full Moon Poya Day", "poya"],
  ["2026-11-08", "Deepavali Festival Day", "public"],
  ["2026-11-24", "Ill Full Moon Poya Day", "poya"],
  ["2026-12-23", "Unduvap Full Moon Poya Day", "poya"],
  ["2026-12-25", "Christmas Day", "public"],

  ["2027-01-15", "Tamil Thai Pongal Day", "public"],
  ["2027-01-22", "Duruthu Full Moon Poya Day", "poya"],
  ["2027-02-04", "Independence Day", "public"],
  ["2027-02-20", "Navam Full Moon Poya Day", "poya"],
  ["2027-03-06", "Maha Shivarathri Day", "public"],
  ["2027-03-10", "Id-Ul-Fitre", "public"],
  ["2027-03-22", "Medin Full Moon Poya Day", "poya"],
  ["2027-03-26", "Good Friday", "public"],
  ["2027-04-13", "Day Prior to Sinhala & Tamil New Year Day", "public"],
  ["2027-04-14", "Sinhala & Tamil New Year Day", "public"],
  ["2027-04-20", "Bak Full Moon Poya Day", "poya"],
  ["2027-05-01", "May Day", "public"],
  ["2027-05-17", "Id-Ul-Alha", "public"],
  ["2027-05-19", "Vesak Full Moon Poya Day", "poya"],
  ["2027-05-20", "Day Following Vesak Full Moon Poya Day", "public"],
  ["2027-06-18", "Poson Full Moon Poya Day", "poya"],
  ["2027-07-18", "Esala Full Moon Poya Day", "poya"],
  ["2027-08-15", "Milad-Un-Nabi", "public"],
  ["2027-08-16", "Nikini Full Moon Poya Day", "poya"],
  ["2027-09-15", "Binara Full Moon Poya Day", "poya"],
  ["2027-10-15", "Vap Full Moon Poya Day", "poya"],
  ["2027-10-28", "Deepavali Festival Day", "public"],
  ["2027-11-13", "Il Full Moon Poya Day", "poya"],
  ["2027-12-13", "Unduvap Full Moon Poya Day", "poya"],
  ["2027-12-25", "Christmas Day", "public"],

  ["2028-01-12", "Duruthu Full Moon Poya Day", "poya"],
  ["2028-01-14", "Tamil Thai Pongal Day", "public"],
  ["2028-02-04", "Independence Day", "public"],
  ["2028-02-23", "Maha Shivarathri Day", "public"],
  ["2028-02-25", "Navam Full Moon Poya Day", "poya"],
  ["2028-02-26", "Id-Ul-Fitre", "public"],
  ["2028-03-25", "Medin Full Moon Poya Day", "poya"],
  ["2028-04-13", "Day Prior to Sinhala & Tamil New Year Day", "public"],
  ["2028-04-14", "Good Friday / Sinhala & Tamil New Year Day", "public"],
  ["2028-04-24", "Bak Full Moon Poya Day", "poya"],
  ["2028-05-01", "May Day", "public"],
  ["2028-05-05", "Id-Ul-Alha", "public"],
  ["2028-05-23", "Vesak Full Moon Poya Day", "poya"],
  ["2028-05-24", "Day Following Vesak Full Moon Poya Day", "public"],
  ["2028-06-22", "Poson Full Moon Poya Day", "poya"],
  ["2028-07-21", "Esala Full Moon Poya Day", "poya"],
  ["2028-08-03", "Milad-Un-Nabi", "public"],
  ["2028-08-20", "Nikini Full Moon Poya Day", "poya"],
  ["2028-09-18", "Binara Full Moon Poya Day", "poya"],
  ["2028-10-17", "Deepavali Festival Day", "public"],
  ["2028-10-18", "Vap Full Moon Poya Day", "poya"],
  ["2028-11-16", "Il Full Moon Poya Day", "poya"],
  ["2028-12-15", "Unduvap Full Moon Poya Day", "poya"],
  ["2028-12-25", "Christmas Day", "public"],

  ["2029-01-14", "Tamil Thai Pongal Day", "public"],
  ["2029-01-30", "Duruthu Full Moon Poya Day", "poya"],
  ["2029-02-04", "Independence Day", "public"],
  ["2029-02-11", "Maha Shivarathri Day", "public"],
  ["2029-02-14", "Id-Ul-Fitre", "public"],
  ["2029-02-28", "Navam Full Moon Poya Day", "poya"],
  ["2029-03-30", "Good Friday / Medin Full Moon Poya Day", "public"],
  ["2029-04-13", "Day Prior to Sinhala & Tamil New Year Day", "public"],
  ["2029-04-14", "Sinhala & Tamil New Year Day", "public"],
  ["2029-04-24", "Id-Ul-Alha", "public"],
  ["2029-04-28", "Bak Full Moon Poya Day", "poya"],
  ["2029-05-01", "May Day", "public"],
  ["2029-05-28", "Vesak Full Moon Poya Day", "poya"],
  ["2029-05-29", "Day Following Vesak Full Moon Poya Day", "public"],
  ["2029-06-26", "Poson Full Moon Poya Day", "poya"],
  ["2029-07-24", "Milad-Un-Nabi", "public"],
  ["2029-07-25", "Esala Full Moon Poya Day", "poya"],
  ["2029-08-24", "Nikini Full Moon Poya Day", "poya"],
  ["2029-09-22", "Binara Full Moon Poya Day", "poya"],
  ["2029-10-22", "Vap Full Moon Poya Day", "poya"],
  ["2029-11-05", "Deepavali Festival Day", "public"],
  ["2029-11-21", "Il Full Moon Poya Day", "poya"],
  ["2029-12-21", "Unduvap Full Moon Poya Day", "poya"],
  ["2029-12-25", "Christmas Day", "public"],

  ["2030-01-14", "Tamil Thai Pongal Day", "public"],
  ["2030-01-19", "Duruthu Full Moon Poya Day", "poya"],
  ["2030-02-04", "Independence Day / Id-Ul-Fitre", "public"],
  ["2030-02-18", "Navam Full Moon Poya Day", "poya"],
  ["2030-03-02", "Maha Shivarathri Day", "public"],
  ["2030-03-19", "Medin Full Moon Poya Day", "poya"],
  [
    "2030-04-13",
    "Day Prior to Sinhala & Tamil New Year Day / Id-Ul-Alha",
    "public",
  ],
  ["2030-04-14", "Sinhala & Tamil New Year Day", "public"],
  ["2030-04-18", "Bak Full Moon Poya Day", "poya"],
  ["2030-04-19", "Good Friday", "public"],
  ["2030-05-01", "May Day", "public"],
  ["2030-05-17", "Vesak Full Moon Poya Day", "poya"],
  ["2030-05-18", "Day Following Vesak Full Moon Poya Day", "public"],
  ["2030-06-16", "Poson Full Moon Poya Day", "poya"],
  ["2030-07-13", "Milad-Un-Nabi", "public"],
  ["2030-07-15", "Esala Full Moon Poya Day", "poya"],
  ["2030-08-13", "Nikini Full Moon Poya Day", "poya"],
  ["2030-09-12", "Binara Full Moon Poya Day", "poya"],
  ["2030-10-11", "Vap Full Moon Poya Day", "poya"],
  ["2030-10-26", "Deepavali Festival Day", "public"],
  ["2030-11-10", "Il Full Moon Poya Day", "poya"],
  ["2030-12-10", "Unduvap Full Moon Poya Day", "poya"],
  ["2030-12-25", "Christmas Day", "public"],
].map(([date, name, type]) => {
  const baseName = name.split(" / ")[0];
  const meta =
    holidayMeta[name] ||
    holidayMeta[baseName] ||
    (type === "poya"
      ? poyaMeta
      : {
          icon: "flag",
          accent: "#345995",
          category: "public",
          blurb: "A Sri Lankan public holiday or festival observance.",
        });

  return {
    date,
    name,
    type,
    category: meta.category || type,
    subCategory:
      meta.subCategory ||
      poyaSubCategories[name] ||
      poyaSubCategories[baseName] ||
      "",
    icon: meta.icon,
    accent: meta.accent,
    blurb: meta.blurb,
  };
});

function parseDate(dateString) {
  return new Date(`${dateString}T00:00:00`);
}

function getEndOfDay(dateString) {
  return new Date(`${dateString}T23:59:59`);
}

function formatDate(date) {
  return date.toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

function renderCountdown(diffMs) {
  if (diffMs <= 0) {
    return `<span>Happening today</span>`;
  }

  const totalSeconds = Math.floor(diffMs / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  const pad = (value) => String(value).padStart(2, "0");

  return `
    <div class="seg"><div class="num">${days}</div><div class="unit">Days</div></div>
    <div class="seg"><div class="num">${pad(hours)}</div><div class="unit">Hrs</div></div>
    <div class="seg"><div class="num">${pad(minutes)}</div><div class="unit">Min</div></div>
    <div class="seg"><div class="num">${pad(seconds)}</div><div class="unit">Sec</div></div>
  `;
}

function getHolidayLabel(holiday) {
  if (holiday.type === "poya") {
    if (holiday.subCategory === "vesak-poson") return "Vesak / Poson Poya";
    if (holiday.subCategory === "major-poya") return "Major Poya Holiday";
    return "Monthly Poya Holiday";
  }

  if (holiday.category === "islamic") return "Islamic Festival";
  if (holiday.category === "christian") return "Christian Festival";
  if (holiday.category === "hindu") return "Hindu / Tamil Festival";
  if (holiday.category === "national") return "National Public Holiday";

  return "Public Holiday";
}

let activeFilter = "all";
const grid = document.getElementById("grid");
const cardRefs = [];

function holidayMatchesFilter(holiday) {
  if (activeFilter === "all") return true;
  if (activeFilter === "public") return holiday.type === "public";
  if (activeFilter === "poya") return holiday.type === "poya";

  if (
    activeFilter === "major-poya" ||
    activeFilter === "monthly-poya" ||
    activeFilter === "vesak-poson"
  ) {
    return holiday.subCategory === activeFilter;
  }

  return holiday.category === activeFilter;
}

function renderCards() {
  if (!grid) return;

  grid.innerHTML = "";
  cardRefs.length = 0;

  let currentYear = "";
  const visibleHolidays = holidays.filter(holidayMatchesFilter);

  visibleHolidays.forEach((holiday) => {
    const year = holiday.date.slice(0, 4);

    if (year !== currentYear) {
      currentYear = year;
      const yearTitle = document.createElement("div");
      yearTitle.className = "year-title";
      yearTitle.innerHTML = `<h2>${year}</h2>`;
      grid.appendChild(yearTitle);
    }

    const card = document.createElement("div");
    card.className = "card";
    card.style.setProperty("--accent", holiday.accent);

    card.innerHTML = `
      <div class="accent-bar"></div>
      <div class="card-body">
        <div class="card-top">
          <div>
            <h3>${holiday.name}</h3>
            <div class="native-name">${getHolidayLabel(holiday)}</div>
          </div>
          <div class="icon-badge">${icons[holiday.icon] || icons.moon}</div>
        </div>

        <div class="badge">${getHolidayLabel(holiday)}</div>
        <div class="timer-row" data-timer></div>
        <div class="date-line">${formatDate(parseDate(holiday.date))}</div>
        <p class="blurb">${holiday.blurb}</p>
      </div>
    `;

    grid.appendChild(card);

    cardRefs.push({
      holiday,
      timerEl: card.querySelector("[data-timer]"),
    });
  });

  if (visibleHolidays.length === 0) {
    grid.innerHTML = `<div class="empty-state">No holidays found for this filter.</div>`;
  }

  tick();
}

function tick() {
  const now = new Date();
  const upcoming = holidays.find((holiday) => getEndOfDay(holiday.date) >= now);

  cardRefs.forEach(({ holiday, timerEl }) => {
    const start = parseDate(holiday.date);
    const end = getEndOfDay(holiday.date);

    timerEl.classList.remove("past", "today");

    if (end < now) {
      timerEl.innerHTML = `<span>Completed</span>`;
      timerEl.classList.add("past");
      return;
    }

    if (start <= now && end >= now) {
      timerEl.innerHTML = `<span>Happening today</span>`;
      timerEl.classList.add("today");
      return;
    }

    timerEl.innerHTML = renderCountdown(start - now);
  });

  if (upcoming) {
    const nextUpName = document.getElementById("nextUpName");
    const nextUpTimer = document.getElementById("nextUpTimer");
    const upcomingStart = parseDate(upcoming.date);

    if (nextUpName) nextUpName.textContent = upcoming.name;
    if (nextUpTimer)
      nextUpTimer.innerHTML = renderCountdown(upcomingStart - now);
  }
}

function setupFilters() {
  const filterButtons = document.querySelectorAll(".filter-btn");

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      activeFilter = button.dataset.filter || "all";

      filterButtons.forEach((btn) => btn.classList.remove("active"));
      button.classList.add("active");

      renderCards();
    });
  });
}

function setupTheme() {
  const themeToggle = document.getElementById("themeToggle");
  const savedTheme = localStorage.getItem("sriLankaCalendarTheme") || "light";

  document.body.dataset.theme = savedTheme;

  if (!themeToggle) return;

  themeToggle.textContent = savedTheme === "dark" ? "Dark" : "Light";

  themeToggle.addEventListener("click", () => {
    const nextTheme = document.body.dataset.theme === "dark" ? "light" : "dark";

    document.body.dataset.theme = nextTheme;
    localStorage.setItem("sriLankaCalendarTheme", nextTheme);
    themeToggle.textContent = nextTheme === "dark" ? "Dark" : "Light";
  });
}

setupFilters();
setupTheme();
renderCards();
setInterval(tick, 1000);
