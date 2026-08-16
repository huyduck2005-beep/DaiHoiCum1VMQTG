function handleNavigation() {
  const hash = window.location.hash || "#home";
  
  if (hash.startsWith("#event-detail-")) {
    const eventId = hash.replace("#event-detail-", "");
    renderEventDetail(eventId);
  } else if (hash.startsWith("#member-detail-")) {
    const memberId = hash.replace("#member-detail-", "");
    renderMemberDetail(memberId);
  } else {
    switch (hash) {
      case "#bch":
        renderBCH();
        break;
      case "#events":
        renderEvents();
        break;
      case "#vankien":
        renderVanKien();
        break;
      case "#home":
      default:
        renderHome();
        break;
    }
  }
}

window.addEventListener("hashchange", handleNavigation);