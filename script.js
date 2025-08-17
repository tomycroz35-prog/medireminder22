const form = document.getElementById("medForm");
const reminderList = document.getElementById("reminderList");

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("medicineName").value;
  const time = document.getElementById("medicineTime").value;

  const li = document.createElement("li");
  li.textContent = `${name} at ${time}`;
  reminderList.appendChild(li);

  scheduleNotification(name, time);
  form.reset();
});

function scheduleNotification(name, time) {
  if ("Notification" in window && Notification.permission === "granted") {
    const now = new Date();
    const [hours, minutes] = time.split(":").map(Number);
    const reminderTime = new Date();
    reminderTime.setHours(hours, minutes, 0, 0);

    let delay = reminderTime.getTime() - now.getTime();
    if (delay < 0) delay += 24 * 60 * 60 * 1000;

    setTimeout(() => {
      new Notification("MediReminder", {
        body: `Time to take: ${name}`,
        icon: "icons/icon-192.png"
      });
    }, delay);
  }
}

if ("Notification" in window && Notification.permission !== "granted") {
  Notification.requestPermission();
}
