(function () {
  if (document.querySelector(".lvm-intro")) {
    return;
  }

  const welcomeModal = document.getElementById("welcomeModal");
  if (welcomeModal) {
    welcomeModal.classList.add("hidden");
  }

  const styles = `
    .lvm-intro {
      position: relative;
      isolation: isolate;
      display: grid;
      grid-template-columns: minmax(0, 1.15fr) minmax(220px, 0.85fr);
      align-items: center;
      gap: clamp(24px, 5vw, 72px);
      width: min(1320px, calc(100% - 48px));
      min-height: clamp(360px, 54vh, 560px);
      margin: 24px auto 0;
      padding: clamp(32px, 6vw, 76px);
      overflow: hidden;
      border: 1px solid rgba(174, 197, 255, 0.16);
      border-radius: 28px;
      background:
        radial-gradient(ellipse at 82% 18%, rgba(80, 120, 209, 0.24), transparent 38%),
        linear-gradient(135deg, #0b1425 0%, #101e38 100%);
      color: #f3f6ff;
      font-family: Inter, "Segoe UI", system-ui, sans-serif;
      box-shadow: 0 28px 80px rgba(0, 0, 0, 0.22);
    }

    .lvm-intro *,
    .lvm-intro *::before,
    .lvm-intro *::after {
      box-sizing: border-box;
    }

    .lvm-intro__copy {
      position: relative;
      z-index: 1;
      max-width: 720px;
    }

    .lvm-intro__eyebrow {
      display: flex;
      align-items: center;
      gap: 10px;
      margin: 0 0 22px;
      color: #c1ccdf;
      font-size: 0.76rem;
      font-weight: 700;
      letter-spacing: 0.16em;
      line-height: 1.5;
      text-transform: uppercase;
    }

    .lvm-intro__eyebrow::before {
      width: 9px;
      height: 9px;
      border-radius: 50%;
      background: #91b4ff;
      box-shadow: 0 0 18px rgba(145, 180, 255, 0.8);
      content: "";
      flex: 0 0 auto;
    }

    .lvm-intro__title {
      max-width: 680px;
      margin: 0;
      color: #f5f7ff;
      font-size: clamp(2.5rem, 6.4vw, 5.7rem);
      font-weight: 600;
      letter-spacing: -0.075em;
      line-height: 0.98;
    }

    .lvm-intro__title span {
      display: block;
      color: #96b6ff;
    }

    .lvm-intro__description {
      max-width: 600px;
      margin: 24px 0 30px;
      color: #c2ccdd;
      font-size: clamp(1rem, 1.7vw, 1.2rem);
      line-height: 1.8;
    }

    .lvm-intro__link {
      display: inline-flex;
      align-items: center;
      gap: 14px;
      min-height: 52px;
      padding: 0 20px;
      border: 1px solid #9ab8ff;
      border-radius: 4px;
      background: #91b4ff;
      color: #0a1427;
      font-size: 0.96rem;
      font-weight: 700;
      text-decoration: none;
      transition: transform 180ms ease, background 180ms ease, box-shadow 180ms ease;
    }

    .lvm-intro__link:hover {
      transform: translateY(-2px);
      background: #b2caff;
      box-shadow: 0 12px 30px rgba(112, 153, 241, 0.24);
      color: #0a1427;
      text-decoration: none;
    }

    .lvm-intro__link:focus-visible {
      outline: 3px solid #fff;
      outline-offset: 4px;
    }

    .lvm-intro__visual {
      position: relative;
      display: grid;
      min-height: 270px;
      place-items: center;
      overflow: hidden;
      border: 1px solid rgba(191, 208, 255, 0.2);
      border-radius: 22px;
      background:
        linear-gradient(145deg, rgba(125, 157, 228, 0.12), rgba(11, 20, 37, 0.3)),
        #101c32;
    }

    .lvm-intro__visual::before,
    .lvm-intro__visual::after {
      position: absolute;
      width: 220px;
      height: 220px;
      border: 1px solid rgba(155, 185, 255, 0.22);
      border-radius: 50%;
      content: "";
    }

    .lvm-intro__visual::before {
      transform: rotate(-28deg) scaleX(0.52);
    }

    .lvm-intro__visual::after {
      transform: rotate(38deg) scaleX(0.52);
    }

    .lvm-intro__orb {
      position: relative;
      z-index: 1;
      display: grid;
      width: 106px;
      height: 106px;
      place-items: center;
      border: 1px solid rgba(207, 220, 255, 0.7);
      border-radius: 28px;
      background: linear-gradient(145deg, #a9c2ff, #6388dc);
      box-shadow: 0 18px 55px rgba(82, 124, 219, 0.35);
      color: #0b1425;
      font-size: 2.8rem;
      font-weight: 700;
      transform: rotate(-8deg);
    }

    .lvm-intro__node {
      position: absolute;
      z-index: 2;
      width: 12px;
      height: 12px;
      border: 2px solid #dce6ff;
      border-radius: 50%;
      background: #91b4ff;
      box-shadow: 0 0 20px rgba(145, 180, 255, 0.8);
    }

    .lvm-intro__node--one {
      top: 24%;
      left: 26%;
    }

    .lvm-intro__node--two {
      right: 20%;
      bottom: 25%;
      width: 9px;
      height: 9px;
    }

    .lvm-intro__caption {
      position: absolute;
      right: 22px;
      bottom: 18px;
      left: 22px;
      color: #c0cce3;
      font-size: 0.68rem;
      font-weight: 700;
      letter-spacing: 0.18em;
      text-align: center;
    }

    .lvm-intro + * {
      scroll-margin-top: 24px;
    }

    @media (max-width: 760px) {
      .lvm-intro {
        grid-template-columns: 1fr;
        width: min(100% - 28px, 640px);
        min-height: 0;
        gap: 28px;
        margin-top: 14px;
        padding: clamp(26px, 7vw, 42px);
        border-radius: 22px;
      }

      .lvm-intro__visual {
        min-height: 200px;
      }

      .lvm-intro__orb {
        width: 82px;
        height: 82px;
        border-radius: 22px;
        font-size: 2.3rem;
      }
    }

    @media (max-width: 420px) {
      .lvm-intro {
        width: calc(100% - 20px);
      }

      .lvm-intro__eyebrow {
        font-size: 0.65rem;
        letter-spacing: 0.12em;
      }

      .lvm-intro__visual {
        min-height: 170px;
      }
    }

    @media (prefers-reduced-motion: reduce) {
      .lvm-intro *,
      .lvm-intro *::before,
      .lvm-intro *::after {
        scroll-behavior: auto !important;
        transition-duration: 0.01ms !important;
      }
    }
  `;

  const style = document.createElement("style");
  style.id = "lvm-intro-styles";
  style.textContent = styles;
  document.head.appendChild(style);

  const intro = document.createElement("section");
  intro.className = "lvm-intro";
  intro.setAttribute("aria-labelledby", "lvm-intro-title");

  const copy = document.createElement("div");
  copy.className = "lvm-intro__copy";

  const eyebrow = document.createElement("p");
  eyebrow.className = "lvm-intro__eyebrow";
  eyebrow.textContent = "Interactive science · KSSM & Cambridge IGCSE";

  const title = document.createElement("h2");
  title.className = "lvm-intro__title";
  title.id = "lvm-intro-title";
  title.append("Science, ");
  const titleAccent = document.createElement("span");
  titleAccent.textContent = "made visible.";
  title.appendChild(titleAccent);

  const description = document.createElement("p");
  description.className = "lvm-intro__description";
  description.textContent =
    "Explore the ideas behind each experiment with interactive labs designed to make learning feel clear, curious, and hands-on.";

  const link = document.createElement("a");
  link.className = "lvm-intro__link";
  link.href = "#lvm-page-content";
  link.append("Explore this page");
  const arrow = document.createElement("span");
  arrow.setAttribute("aria-hidden", "true");
  arrow.textContent = "↓";
  link.appendChild(arrow);
  if (welcomeModal) {
    link.href = "#welcomeModal";
    link.addEventListener("click", function (event) {
      event.preventDefault();
      welcomeModal.classList.remove("hidden");
      const enterLabButton = document.getElementById("enterLabBtn");
      if (enterLabButton) {
        enterLabButton.focus();
      }
    });
  }

  copy.append(eyebrow, title, description, link);

  const visual = document.createElement("div");
  visual.className = "lvm-intro__visual";
  visual.setAttribute("aria-hidden", "true");
  visual.innerHTML =
    '<span class="lvm-intro__node lvm-intro__node--one"></span>' +
    '<span class="lvm-intro__node lvm-intro__node--two"></span>' +
    '<span class="lvm-intro__orb">M</span>' +
    '<span class="lvm-intro__caption">SIMULATE · OBSERVE · UNDERSTAND</span>';

  intro.append(copy, visual);

  const header = Array.from(document.querySelectorAll("header")).find((candidate) => {
    let ancestor = candidate;
    while (ancestor && ancestor !== document.body) {
      if (
        ancestor.hidden ||
        ancestor.classList.contains("hidden") ||
        window.getComputedStyle(ancestor).display === "none"
      ) {
        return false;
      }
      ancestor = ancestor.parentElement;
    }
    return true;
  });
  if (header) {
    header.insertAdjacentElement("afterend", intro);
  } else {
    document.body.insertAdjacentElement("afterbegin", intro);
  }

  let pageContent = intro.nextElementSibling;
  while (pageContent && /^(SCRIPT|STYLE|NOSCRIPT)$/.test(pageContent.tagName)) {
    pageContent = pageContent.nextElementSibling;
  }
  if (pageContent) {
    if (!pageContent.id) {
      pageContent.id = "lvm-page-content";
    } else {
      link.href = "#" + pageContent.id;
    }
  } else {
    link.removeAttribute("href");
    link.addEventListener("click", function (event) {
      event.preventDefault();
      window.scrollBy({ top: window.innerHeight * 0.75, behavior: "smooth" });
    });
  }
})();
