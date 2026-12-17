(function () {
  const script = document.currentScript;
  if (!script) {
    console.error("Labsim intro could not determine its asset location.");
    return;
  }

  if (document.documentElement.dataset.lvmIntroLoaded === "true") {
    return;
  }
  document.documentElement.dataset.lvmIntroLoaded = "true";

  const assetRoot = new URL("./", script.src);
  const stylesheetUrl = new URL("intro.css", assetRoot).href;
  if (!document.querySelector('link[rel="stylesheet"][href="' + stylesheetUrl + '"]')) {
    const stylesheet = document.createElement("link");
    stylesheet.rel = "stylesheet";
    stylesheet.href = stylesheetUrl;
    document.head.appendChild(stylesheet);
  }

  const existingIntro = document.querySelector(".intro");
  if (existingIntro) {
    return;
  }

  async function insertIntro() {
    const response = await fetch(new URL("intro.html", assetRoot));
    if (!response.ok) {
      throw new Error("Intro request failed with status " + response.status);
    }

    const html = await response.text();
    const introDocument = new DOMParser().parseFromString(html, "text/html");
    const sourceIntro = introDocument.querySelector("section.intro");
    if (!sourceIntro) {
      throw new Error("The shared intro markup is missing from intro.html.");
    }

    const intro = document.importNode(sourceIntro, true);
    const welcomeModal = document.getElementById("welcomeModal");
    const action = intro.querySelector(".intro__action");

    if (welcomeModal && action) {
      welcomeModal.classList.add("hidden");
      action.href = "#welcomeModal";
      action.addEventListener("click", function (event) {
        event.preventDefault();
        welcomeModal.classList.remove("hidden");
        const enterLabButton = document.getElementById("enterLabBtn");
        if (enterLabButton) {
          enterLabButton.focus();
        }
      });
    } else {
      const pageContent = document.querySelector("main:not(.intro), #mainContainer, .container");
      if (pageContent) {
        if (!pageContent.id) {
          pageContent.id = "lvm-page-content";
        }
        if (action) {
          action.href = "#" + pageContent.id;
        }
      }
    }

    const visibleHeader = Array.from(document.querySelectorAll("header")).find(function (header) {
      let ancestor = header;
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

    if (visibleHeader) {
      visibleHeader.insertAdjacentElement("afterend", intro);
    } else {
      const navigation = document.querySelector(".lab-navigation");
      if (navigation) {
        navigation.insertAdjacentElement("afterend", intro);
      } else {
        document.body.insertAdjacentElement("afterbegin", intro);
      }
    }
  }

  insertIntro().catch(function (error) {
    document.documentElement.dataset.lvmIntroLoaded = "error";
    console.error("Labsim intro failed to load:", error);
  });
})();
