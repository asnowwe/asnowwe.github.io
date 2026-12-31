"use strict";

const apps = document.querySelector("#apps");
const profile = document.querySelector("#profile");
const switcher = document.querySelector(".switcher");
const appsButton = document.querySelector("#all-apps");
const profileButton = document.querySelector("#profile-tab");
const statusLine = document.querySelector("#status");

function showPage() {
  const showingProfile = location.hash === "#pencapaian";
  apps.hidden = showingProfile;
  profile.hidden = !showingProfile;
  appsButton.setAttribute("aria-pressed", String(!showingProfile));
  profileButton.setAttribute("aria-pressed", String(showingProfile));
  statusLine.textContent = showingProfile ? "Pencapaian Cikgu Asnawi Romly." :
    apps.querySelectorAll("a").length + " aplikasi dipaparkan.";
}

window.addEventListener("hashchange", showPage);
appsButton.addEventListener("click", () => { if (apps.hidden) location.hash = "aplikasi"; });
profileButton.addEventListener("click", () => { if (profile.hidden) location.hash = "pencapaian"; });
showPage();
switcher.hidden = false;
