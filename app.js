const routes = {
  "splash": "screens/splash.html",
  "login": "screens/login.html",
  "otp": "screens/otp.html",
  "onboarding-profile": "screens/onboarding-profile.html",
  "onboarding-location": "screens/onboarding-location.html",
  "onboarding-ngo": "screens/onboarding-ngo.html",
  "onboarding-summary": "screens/onboarding-summary.html",
  "home": "screens/home.html",
  "labour-list": "screens/labour-list.html",
  "labour-add-basic": "screens/labour-add-basic.html",
  "labour-add-category": "screens/labour-add-category.html",
  "labour-add-skills": "screens/labour-add-skills.html",
  "labour-add-location": "screens/labour-add-location.html",
  "labour-add-docs": "screens/labour-add-docs.html",
  "labour-add-training": "screens/labour-add-training.html",
  "labour-add-summary": "screens/labour-add-summary.html",
  "labour-profile": "screens/labour-profile.html",
  "labour-edit": "screens/labour-edit.html",
  "labour-verify": "screens/labour-verify.html",
  "labour-training-update": "screens/labour-training-update.html",
  "jobs-nearby": "screens/jobs-nearby.html",
  "job-detail": "screens/job-detail.html",
  "job-suggest-labours": "screens/job-suggest-labours.html",
  "job-suggestion-confirm": "screens/job-suggestion-confirm.html",
  "job-monitor": "screens/job-monitor.html",
  "job-monitor-labour": "screens/job-monitor-labour.html",
  "complaints-list": "screens/complaints-list.html",
  "complaint-detail": "screens/complaint-detail.html",
  "commission-overview": "screens/commission-overview.html",
  "commission-detail": "screens/commission-detail.html",
  "reports-overview": "screens/reports-overview.html",
  "report-labour-onboarding": "screens/report-labour-onboarding.html",
  "report-attendance": "screens/report-attendance.html",
  "notifications": "screens/notifications.html",
  "support": "screens/support.html",
  "profile": "screens/profile.html",
  "profile-edit": "screens/profile-edit.html",
  "settings": "screens/settings.html"
};

async function loadScreen(screenName) {
  const app = document.getElementById("app");

  if (!routes[screenName]) {
    app.innerHTML = `<div class="screen active">
        <h2>Error</h2>
        <p>Screen "${screenName}" not found.</p>
        <a class="button" data-nav="home">Go Home</a>
      </div>`;
    attachNavigation();
    return;
  }

  const res = await fetch(routes[screenName]);
  const html = await res.text();
  app.innerHTML = html;
  attachNavigation();
}

function attachNavigation() {
  document.querySelectorAll("[data-nav]").forEach(el => {
    el.addEventListener("click", () => {
      const next = el.getAttribute("data-nav");
      loadScreen(next);
    });
  });

  const menuBtn = document.getElementById("menuBtn");
  const drawer = document.getElementById("sideDrawer");
  const backdrop = document.getElementById("backdrop");

  if (menuBtn && drawer && backdrop) {
    menuBtn.addEventListener("click", () => {
      drawer.classList.add("open");
      backdrop.classList.add("show");
    });

    backdrop.addEventListener("click", () => {
      drawer.classList.remove("open");
      backdrop.classList.remove("show");
    });
  }
}

// start
loadScreen("splash");
