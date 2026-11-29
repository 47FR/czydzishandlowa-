const sundayMessagesByDate = {
  "2026-01-25": "Tak, dzisiaj jest niedziela handlowa.",
  "2026-03-29": "Tak, dzisiaj jest niedziela handlowa.",
  "2026-04-26": "Tak, dzisiaj jest niedziela handlowa.",
  "2026-06-28": "Tak, dzisiaj jest niedziela handlowa.",
  "2026-08-30": "Tak, dzisiaj jest niedziela handlowa.",
  "2026-12-06": "Tak, dzisiaj jest niedziela handlowa.",
  "2026-12-13": "Tak, dzisiaj jest niedziela handlowa.",
  "2026-12-20": "Tak, dzisiaj jest niedziela handlowa.",
  "2027-01-31": "Tak, dzisiaj jest niedziela handlowa.",
  "2027-03-21": "Tak, dzisiaj jest niedziela handlowa.",
  "2027-04-25": "Tak, dzisiaj jest niedziela handlowa.",
  "2027-06-27": "Tak, dzisiaj jest niedziela handlowa.",
  "2027-08-29": "Tak, dzisiaj jest niedziela handlowa.",
  "2027-12-05": "Tak, dzisiaj jest niedziela handlowa.",
  "2027-12-12": "Tak, dzisiaj jest niedziela handlowa.",
  "2027-12-19": "Tak, dzisiaj jest niedziela handlowa."
};

function parseLocalDate(dateStr) {
  const [year, month, day] = dateStr.split("-").map(Number);
  return new Date(year, month - 1, day, 0, 0, 0, 0);
}

function formatDateKey(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function updateDateAndCountdown() {
  const banner = document.getElementById("date-banner");
  const countdownEl = document.getElementById("countdown");
  if (!banner || !countdownEl) return;

  const now = new Date();
  const todayStart = new Date(now.getFullYear(), now.getMonth(), now.getDate(), 0, 0, 0, 0);
  const todayKey = formatDateKey(todayStart);
  const isSunday = todayStart.getDay() === 0;

  if (!isSunday) {
    banner.textContent = "Dźiś nie jest niedziela";
  } else if (sundayMessagesByDate[todayKey]) {
    banner.textContent = sundayMessagesByDate[todayKey];
  } else {
    banner.textContent = "Dźiś jest niedziela niehandlowa";
  }

  const msPerDay = 1000 * 60 * 60 * 24;
  const upcomingDates = Object.keys(sundayMessagesByDate)
    .map((key) => ({
      key,
      date: parseLocalDate(key),
      daysAway: Math.round((parseLocalDate(key) - todayStart) / msPerDay)
    }))
    .filter((entry) => entry.daysAway > 0)
    .sort((a, b) => a.daysAway - b.daysAway);

  if (sundayMessagesByDate[todayKey]) {
    countdownEl.textContent = "Niedziela handlowa jest dźisiaj: (0 dni).";
  } else if (upcomingDates.length > 0) {
    const next = upcomingDates[0];
    const unit = next.daysAway === 1 ? "dzień" : "dni";
    countdownEl.textContent = `Najbliższa niedziela handlowa jest za: ${next.daysAway} ${unit} (${next.key}).`;
  } else {
    countdownEl.textContent = "No upcoming dates in the list.";
  }
}

updateDateAndCountdown();