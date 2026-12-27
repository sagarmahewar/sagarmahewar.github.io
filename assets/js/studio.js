// Add future Reels here; titles and categories should describe the actual content.
const studioCreations = [
  {
    title: "Featured Reel",
    category: "",
    url: "https://www.instagram.com/reel/DhS4BRCN1j7/"
  }
];

const studio = document.querySelector("#studio");
const studioPlayer = studio.querySelector(".studio-player");
const studioEmbed = studio.querySelector(".studio-embed");
const studioStatus = studio.querySelector(".studio-embed-status");
const studioCollection = studio.querySelector(".studio-collection-list");
const studioClose = studio.querySelector(".studio-close");
// Add future Reels here; titles and categories should describe the actual// Select All
// Add future Reels here; titles and categories should describe the actual content.
const studioCreations = [
  {
    title: "Featured Reel",
    category: "",
    url: "https://www.instagram.com/reel/DhdE4sAq63w/?utm_source=ig_web_copy_link&bqrl=MzRlODBiNWFlZA==&avpt=MzRlODBiNWFlZA=="
  }
];

const studio = document.querySelector("#studio");
const studioPlayer = studio.querySelector(".studio-player");
const studioEmbed = studio.querySelector(".studio-embed");
const studioStatus = studio.querySelector(".studio-embed-status");
const studioCollection = studio.querySelector(".studio-collection-list");
const studioClose = studio.querySelector(".studio-close");
const studioExplore = studio.querySelector(".studio-explore");
let studioTrigger = null;
let instagramScriptPromise;
let studioLoadId = 0;

function loadInstagramScript() {
  if (window.instgrm && window.instgrm.Embeds) {
    return Promise.resolve();
  }
  if (!instagramScriptPromise) {
    instagramScriptPromise = new Promise((resolve, reject) => {
      const script = document.createElement("script");
      script.async = true;
      script.src = "https://www.instagram.com/embed.js";
      script.onload = resolve;
      script.onerror = () => {
        script.remove();
        reject(new Error("Instagram embed script could not be loaded."));
      };
      document.head.appendChild(script);
    }).catch((error) => {
      instagramScriptPromise = null;
      throw error;
    });
  }
  return instagramScriptPromise;
}

function closeStudioPlayer(restoreFocus = false) {
  studioLoadId += 1;
  studioPlayer.hidden = true;
  studioEmbed.replaceChildren();
  studioStatus.textContent = "";
  if (restoreFocus && studioTrigger) {
    studioTrigger.focus();
  }
}

function openStudioPlayer(creation, trigger) {
  const loadId = ++studioLoadId;
  studioTrigger = trigger;
  studioPlayer.querySelector("[data-studio-original]").href = creation.url;
  studioEmbed.replaceChildren();

  const blockquote = document.createElement("blockquote");
  blockquote.className = "instagram-media";
  blockquote.setAttribute("data-instgrm-permalink", creation.url);
  blockquote.setAttribute("data-instgrm-version", "14");
  const link = document.createElement("a");
  link.href = creation.url;
  link.target = "_blank";
  link.rel = "noopener noreferrer";
  link.textContent = "View this Reel on Instagram";
  blockquote.appendChild(link);
  studioEmbed.appendChild(blockquote);

  studioPlayer.hidden = false;
  studioStatus.textContent = "Loading Instagram's player. Playback depends on Instagram's availability and access settings.";
  studioPlayer.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" });
  studioClose.focus({ preventScroll: true });

  loadInstagramScript().then(() => {
    if (loadId !== studioLoadId) return;
    if (window.instgrm && window.instgrm.Embeds) {
      window.instgrm.Embeds.process();
      studioStatus.textContent = "If the player does not appear or the Reel is unavailable, use the Instagram link above.";
    } else {
      studioStatus.textContent = "Instagram's player is unavailable. Use the Instagram link above.";
    }
  }).catch(() => {
    if (loadId !== studioLoadId) return;
    studioEmbed.replaceChildren();
    studioStatus.textContent = "Instagram's player could not be loaded. Use the Instagram link above.";
  });
}

studioCreations.forEach((creation, index) => {
  const button = document.createElement("button");
  button.type = "button";
  button.className = "studio-collection-item";
  const label = document.createElement("span");
  label.className = "studio-label";
  label.textContent = creation.category || "Instagram Reel";
  const title = document.createElement("strong");
  title.textContent = creation.title;
  const action = document.createElement("span");
  action.textContent = "Enter the screening room ↗";
  button.append(label, title, action);
  button.addEventListener("click", () => openStudioPlayer(creation, button));
  studioCollection.appendChild(button);
  if (index === 0) {
    studio.querySelector("[data-studio-watch]").addEventListener("click", (event) => openStudioPlayer(creation, event.currentTarget));
    studio.querySelector(".studio-feature [data-studio-original]").href = creation.url;
  }
});

studioClose.addEventListener("click", () => closeStudioPlayer(true));
studioExplore.addEventListener("click", () => {
  studio.querySelector(".studio-collection").scrollIntoView({
    behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
    block: "start"
  });
});

let studioWasHidden = studio.hidden;
new MutationObserver(() => {
  if (studioWasHidden && !studio.hidden) window.scrollTo({ top: 0, behavior: "auto" });
  if (studio.hidden && !studioPlayer.hidden) closeStudioPlayer();
  studioWasHidden = studio.hidden;
}).observe(studio, { attributes: true, attributeFilter: ["hidden"] });

if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const reveals = studio.querySelectorAll(".studio-reveal");
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.remove("is-pending");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });
  reveals.forEach((element) => {
    element.classList.add("is-pending");
    observer.observe(element);
  });
}
Add future Reels here; titles and categories should describe the actual content.
const studioCreations = [
  {
    title: "Featured Reel",
    category: "",
    url: "https://www.instagram.com/reel/DhdE4sAq63w/?utm_source=ig_web_copy_link&bqrl=MzRlODBiNWFlZA==&avpt=MzRlODBiNWFlZA=="
  }
];

const studio = document.querySelector("#studio");
const studioPlayer = studio.querySelector(".studio-player");
const studioEmbed = studio.querySelector(".studio-embed");
const studioStatus = studio.querySelector(".studio-embed-status");
const studioCollection = studio.querySelector(".studio-collection-list");
const studioClose = studio.querySelector(".studio-close");
const studioExplore = studio.querySelector(".studio-explore");
let studioTrigger = null;
let instagramScriptPromise;
let studioLoadId = 0;

function loadInstagramScript() {
  if (window.instgrm && window.instgrm.Embeds) {
    return Promise.resolve();
  }
  if (!instagramScriptPromise) {
    instagramScriptPromise = new Promise((resolve, reject) => {
      const script = document.createElement("script");
      script.async = true;
      script.src = "https://www.instagram.com/embed.js";
      script.onload = resolve;
      script.onerror = () => {
        script.remove();
        reject(new Error("Instagram embed script could not be loaded."));
      };
      document.head.appendChild(script);
    }).catch((error) => {
      instagramScriptPromise = null;
      throw error;
    });
  }
  return instagramScriptPromise;
}

function closeStudioPlayer(restoreFocus = false) {
  studioLoadId += 1;
  studioPlayer.hidden = true;
  studioEmbed.replaceChildren();
  studioStatus.textContent = "";
  if (restoreFocus && studioTrigger) {
    studioTrigger.focus();
  }
}

function openStudioPlayer(creation, trigger) {
  const loadId = ++studioLoadId;
  studioTrigger = trigger;
  studioPlayer.querySelector("[data-studio-original]").href = creation.url;
  studioEmbed.replaceChildren();

  const blockquote = document.createElement("blockquote");
  blockquote.className = "instagram-media";
  blockquote.setAttribute("data-instgrm-permalink", creation.url);
  blockquote.setAttribute("data-instgrm-version", "14");
  const link = document.createElement("a");
  link.href = creation.url;
  link.target = "_blank";
  link.rel = "noopener noreferrer";
  link.textContent = "View this Reel on Instagram";
  blockquote.appendChild(link);
  studioEmbed.appendChild(blockquote);

  studioPlayer.hidden = false;
  studioStatus.textContent = "Loading Instagram's player. Playback depends on Instagram's availability and access settings.";
  studioPlayer.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" });
  studioClose.focus({ preventScroll: true });

  loadInstagramScript().then(() => {
    if (loadId !== studioLoadId) return;
    if (window.instgrm && window.instgrm.Embeds) {
      window.instgrm.Embeds.process();
      studioStatus.textContent = "If the player does not appear or the Reel is unavailable, use the Instagram link above.";
    } else {
      studioStatus.textContent = "Instagram's player is unavailable. Use the Instagram link above.";
    }
  }).catch(() => {
    if (loadId !== studioLoadId) return;
    studioEmbed.replaceChildren();
    studioStatus.textContent = "Instagram's player could not be loaded. Use the Instagram link above.";
  });
}

studioCreations.forEach((creation, index) => {
  const button = document.createElement("button");
  button.type = "button";
  button.className = "studio-collection-item";
  const label = document.createElement("span");
  label.className = "studio-label";
  label.textContent = creation.category || "Instagram Reel";
  const title = document.createElement("strong");
  title.textContent = creation.title;
  const action = document.createElement("span");
  action.textContent = "Enter the screening room ↗";
  button.append(label, title, action);
  button.addEventListener("click", () => openStudioPlayer(creation, button));
  studioCollection.appendChild(button);
  if (index === 0) {
    studio.querySelector("[data-studio-watch]").addEventListener("click", (event) => openStudioPlayer(creation, event.currentTarget));
    studio.querySelector(".studio-feature [data-studio-original]").href = creation.url;
  }
});

studioClose.addEventListener("click", () => closeStudioPlayer(true));
studioExplore.addEventListener("click", () => {
  studio.querySelector(".studio-collection").scrollIntoView({
    behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
    block: "start"
  });
});

let studioWasHidden = studio.hidden;
new MutationObserver(() => {
  if (studioWasHidden && !studio.hidden) window.scrollTo({ top: 0, behavior: "auto" });
  if (studio.hidden && !studioPlayer.hidden) closeStudioPlayer();
  studioWasHidden = studio.hidden;
}).observe(studio, { attributes: true, attributeFilter: ["hidden"] });

if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const reveals = studio.querySelectorAll(".studio-reveal");
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.remove("is-pending");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });
  reveals.forEach((element) => {
    element.classList.add("is-pending");
    observer.observe(element);
  });
}
 content.
const studioCreations = [
  {
    title: "Featured Reel",
    category: "",
    url: "https://www.instagram.com/reel/DhdE4sAq63w/?utm_source=ig_web_copy_link&bqrl=MzRlODBiNWFlZA==&avpt=MzRlODBiNWFlZA=="
  }
];

const studio = document.querySelector("#studio");
const studioPlayer = studio.querySelector(".studio-player");
const studioEmbed = studio.querySelector(".studio-embed");
const studioStatus = studio.querySelector(".studio-embed-status");
const studioCollection = studio.querySelector(".studio-collection-list");
const studioClose = studio.querySelector(".studio-close");
const studioExplore = studio.querySelector(".studio-explore");
let studioTrigger = null;
let instagramScriptPromise;
let studioLoadId = 0;

function loadInstagramScript() {
  if (window.instgrm && window.instgrm.Embeds) {
    return Promise.resolve();
  }
  if (!instagramScriptPromise) {
    instagramScriptPromise = new Promise((resolve, reject) => {
      const script = document.createElement("script");
      script.async = true;
      script.src = "https://www.instagram.com/embed.js";
      script.onload = resolve;
      script.onerror = () => {
        script.remove();
        reject(new Error("Instagram embed script could not be loaded."));
      };
      document.head.appendChild(script);
    }).catch((error) => {
      instagramScriptPromise = null;
      throw error;
    });
  }
  return instagramScriptPromise;
}

function closeStudioPlayer(restoreFocus = false) {
  studioLoadId += 1;
  studioPlayer.hidden = true;
  studioEmbed.replaceChildren();
  studioStatus.textContent = "";
  if (restoreFocus && studioTrigger) {
    studioTrigger.focus();
  }
}

function openStudioPlayer(creation, trigger) {
  const loadId = ++studioLoadId;
  studioTrigger = trigger;
  studioPlayer.querySelector("[data-studio-original]").href = creation.url;
  studioEmbed.replaceChildren();

  const blockquote = document.createElement("blockquote");
  blockquote.className = "instagram-media";
  blockquote.setAttribute("data-instgrm-permalink", creation.url);
  blockquote.setAttribute("data-instgrm-version", "14");
  const link = document.createElement("a");
  link.href = creation.url;
  link.target = "_blank";
  link.rel = "noopener noreferrer";
  link.textContent = "View this Reel on Instagram";
  blockquote.appendChild(link);
  studioEmbed.appendChild(blockquote);

  studioPlayer.hidden = false;
  studioStatus.textContent = "Loading Instagram's player. Playback depends on Instagram's availability and access settings.";
  studioPlayer.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" });
  studioClose.focus({ preventScroll: true });

  loadInstagramScript().then(() => {
    if (loadId !== studioLoadId) return;
    if (window.instgrm && window.instgrm.Embeds) {
      window.instgrm.Embeds.process();
      studioStatus.textContent = "If the player does not appear or the Reel is unavailable, use the Instagram link above.";
    } else {
      studioStatus.textContent = "Instagram's player is unavailable. Use the Instagram link above.";
    }
  }).catch(() => {
    if (loadId !== studioLoadId) return;
    studioEmbed.replaceChildren();
    studioStatus.textContent = "Instagram's player could not be loaded. Use the Instagram link above.";
  });
}

studioCreations.forEach((creation, index) => {
  const button = document.createElement("button");
  button.type = "button";
  button.className = "studio-collection-item";
  const label = document.createElement("span");
  label.className = "studio-label";
  label.textContent = creation.category || "Instagram Reel";
  const title = document.createElement("strong");
  title.textContent = creation.title;
  const action = document.createElement("span");
  action.textContent = "Enter the screening room ↗";
  button.append(label, title, action);
  button.addEventListener("click", () => openStudioPlayer(creation, button));
  studioCollection.appendChild(button);
  if (index === 0) {
    studio.querySelector("[data-studio-watch]").addEventListener("click", (event) => openStudioPlayer(creation, event.currentTarget));
    studio.querySelector(".studio-feature [data-studio-original]").href = creation.url;
  }
});

studioClose.addEventListener("click", () => closeStudioPlayer(true));
studioExplore.addEventListener("click", () => {
  studio.querySelector(".studio-collection").scrollIntoView({
    behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
    block: "start"
  });
});

let studioWasHidden = studio.hidden;
new MutationObserver(() => {
  if (studioWasHidden && !studio.hidden) window.scrollTo({ top: 0, behavior: "auto" });
  if (studio.hidden && !studioPlayer.hidden) closeStudioPlayer();
  studioWasHidden = studio.hidden;
}).observe(studio, { attributes: true, attributeFilter: ["hidden"] });

if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const reveals = studio.querySelectorAll(".studio-reveal");
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.remove("is-pending");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });
  reveals.forEach((element) => {
    element.classList.add("is-pending");
    observer.observe(element);
  });
}
const studioExplore = studio.querySelector(".studio-explore");
DhS4BRCN1j7
  hDhS4BRCN1j7
    S4BRCN1j7
  let studioTrigger = null;
let instagramScriptPromise;
let studioLoadId = 0;

function loadInstagramScript() {
  if (window.instgrm && window.instgrm.Embeds) {
    return Promise.resolve();
  }
  if (!instagramScriptPromise) {
    instagramScriptPromise = new Promise((resolve, reject) => {
      const script = document.createElement("script");
      script.async = true;
      script.src = "https://www.instagram.com/embed.js";
      script.onload = resolve;
      script.onerror = () => {
        script.remove();
        reject(new Error("Instagram embed script could not be loaded."));
      };
      document.head.appendChild(script);
    }).catch((error) => {
      instagramScriptPromise = null;
      throw error;
    });
  }
  return instagramScriptPromise;
}

function closeStudioPlayer(restoreFocus = false) {
  studioLoadId += 1;
  studioPlayer.hidden = true;
  studioEmbed.replaceChildren();
  studioStatus.textContent = "";
  if (restoreFocus && studioTrigger) {
    studioTrigger.focus();
  }
}

function openStudioPlayer(creation, trigger) {
  const loadId = ++studioLoadId;
  studioTrigger = trigger;
  studioPlayer.querySelector("[data-studio-original]").href = creation.url;
  studioEmbed.replaceChildren();

  const blockquote = document.createElement("blockquote");
  blockquote.className = "instagram-media";
  blockquote.setAttribute("data-instgrm-permalink", creation.url);
  blockquote.setAttribute("data-instgrm-version", "14");
  const link = document.createElement("a");
  link.href = creation.url;
  link.target = "_blank";
  link.rel = "noopener noreferrer";
  link.textContent = "View this Reel on Instagram";
  blockquote.appendChild(link);
  studioEmbed.appendChild(blockquote);

  studioPlayer.hidden = false;
  studioStatus.textContent = "Loading Instagram's player. Playback depends on Instagram's availability and access settings.";
  studioPlayer.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" });
  studioClose.focus({ preventScroll: true });

  loadInstagramScript().then(() => {
    if (loadId !== studioLoadId) return;
    if (window.instgrm && window.instgrm.Embeds) {
      window.instgrm.Embeds.process();
      studioStatus.textContent = "If the player does not appear or the Reel is unavailable, use the Instagram link above.";
    } else {
      studioStatus.textContent = "Instagram's player is unavailable. Use the Instagram link above.";
    }
  }).catch(() => {
    if (loadId !== studioLoadId) return;
    studioEmbed.replaceChildren();
    studioStatus.textContent = "Instagram's player could not be loaded. Use the Instagram link above.";
  });
}

studioCreations.forEach((creation, index) => {
  const button = document.createElement("button");
  button.type = "button";
  button.className = "studio-collection-item";
  const label = document.createElement("span");
  label.className = "studio-label";
  label.textContent = creation.category || "Instagram Reel";
  const title = document.createElement("strong");
  title.textContent = creation.title;
  const action = document.createElement("span");
  action.textContent = "Enter the screening room ↗";
  button.append(label, title, action);
  button.addEventListener("click", () => openStudioPlayer(creation, button));
  studioCollection.appendChild(button);
  if (index === 0) {
    studio.querySelector("[data-studio-watch]").addEventListener("click", (event) => openStudioPlayer(creation, event.currentTarget));
    studio.querySelector(".studio-feature [data-studio-original]").href = creation.url;
  }
});

studioClose.addEventListener("click", () => closeStudioPlayer(true));
studioExplore.addEventListener("click", () => {
  studio.querySelector(".studio-collection").scrollIntoView({
    behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
    block: "start"
  });
});

let studioWasHidden = studio.hidden;
new MutationObserver(() => {
  if (studioWasHidden && !studio.hidden) window.scrollTo({ top: 0, behavior: "auto" });
  if (studio.hidden && !studioPlayer.hidden) closeStudioPlayer();
  studioWasHidden = studio.hidden;
}).observe(studio, { attributes: true, attributeFilter: ["hidden"] });

if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const reveals = studio.querySelectorAll(".studio-reveal");
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.remove("is-pending");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });
  reveals.forEach((element) => {
    element.classList.add("is-pending");
    observer.observe(element);
  });
}
