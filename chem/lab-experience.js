(() => {
  const subject = document.documentElement.dataset.subject;
  const subjects = [
    ["Biology", "https://lvm-biology.onrender.com/"],
    ["Chemistry", "https://lvm-chemistry.onrender.com/"],
    ["Physics", "https://lvm-physics.onrender.com/"]
  ];

  const skip = document.createElement("a");
  skip.className = "lab-skip";
  skip.href = "#lab-content";
  skip.textContent = "Skip to content";
  skip.addEventListener("click", (event) => {
    const welcome = document.getElementById("welcomeModal");
    const target = welcome && welcome.offsetParent !== null
      ? welcome.querySelector("button")
      : Array.from(document.querySelectorAll(".intro__action, main, #mainContainer, .container"))
        .find((element) => element.offsetParent !== null);
    if (target) {
      event.preventDefault();
      if (!target.matches("button, a, input, select, textarea")) {
        target.setAttribute("tabindex", "-1");
      }
      target.focus();
    }
  });

  const nav = document.createElement("nav");
  nav.className = "lab-navigation";
  nav.setAttribute("aria-label", "Science lab navigation");
  const brand = document.createElement("a");
  brand.className = "lab-brand";
  brand.href = "/index.html";
  brand.textContent = `${subject} lab`;
  nav.appendChild(brand);
  const links = document.createElement("div");
  links.className = "lab-navigation-links";
  const destinations = [
    ["All subjects", "https://lvm-psi.vercel.app/labsim/index.html"],
    ...subjects,
    ["Contact", "https://contact-mozzabot.vercel.app"]
  ];
  destinations.forEach(([label, url]) => {
    const link = document.createElement("a");
    link.href = label === subject ? "/index.html" : url;
    link.textContent = label;
    if (label === subject) {
      link.setAttribute("aria-current", /^\/(?:index\.html)?$/.test(location.pathname) ? "page" : "location");
    }
    links.appendChild(link);
  });
  nav.appendChild(links);

  const offline = document.createElement("p");
  offline.className = "lab-offline";
  offline.setAttribute("role", "status");
  offline.textContent = "You are offline. Previously visited pages may still be available.";
  const updateConnection = () => offline.classList.toggle("is-visible", !navigator.onLine);
  window.addEventListener("online", updateConnection);
  window.addEventListener("offline", updateConnection);
  updateConnection();
  document.body.prepend(skip, nav, offline);

  if ("serviceWorker" in navigator && window.isSecureContext) {
    const needsFirstVisitCache = !navigator.serviceWorker.controller;
    navigator.serviceWorker.register("/service-worker.js")
      .then(() => navigator.serviceWorker.ready)
      .then((registration) => {
        if (needsFirstVisitCache) {
          const resources = Array.from(document.querySelectorAll("script[src], link[rel=stylesheet], img[src]"))
            .map((element) => element.src || element.href);
          registration.active.postMessage({ type: "CACHE_VISIT", urls: [window.location.href, ...resources] });
        }
      })
      .catch((error) => {
        console.error("Could not register the offline service worker:", error);
      });
  }
})();
