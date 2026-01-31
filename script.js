// for clock (South Africa, Cambodia)

function startClocks() {
  const zaEl = document.getElementById("time-za");
  const khEl = document.getElementById("time-kh");

  if (!zaEl || !khEl) return;

  const formatTime = (timeZone) =>
    new Intl.DateTimeFormat("en-GB", {
      timeZone,
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit"
    }).format(new Date());

  function update() {
    zaEl.textContent = formatTime("Africa/Johannesburg");
    khEl.textContent = formatTime("Asia/Phnom_Penh");
  }

  update();                 // run immediately
  setInterval(update, 1000);
}

startClocks();
