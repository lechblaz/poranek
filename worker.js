// Shows the messages that arrive for this page, and opens it on a tap. From iOS 18.4 on, the phone
// does both by itself. It holds nothing else: the page never depends on it.

addEventListener("install", () => skipWaiting());

addEventListener("push", (event) => {
  let message = { title: "Poranek" };
  try {
    message = { ...message, ...event.data.json().notification };
  } catch {
    // A phone takes the permission away if a message arrives and nothing is shown.
  }
  const { title, navigate, ...options } = message;
  event.waitUntil(registration.showNotification(title, { ...options, icon: "icon.png", data: navigate }));
});

addEventListener("notificationclick", (event) => {
  event.notification.close();
  event.waitUntil(open(event.notification.data ?? registration.scope));
});

/** Brings the page to the front if it's open already, and tells it why. Opens it otherwise. */
async function open(address) {
  const [page] = await clients.matchAll({ type: "window", includeUncontrolled: true });
  if (!page) return clients.openWindow(address);
  page.postMessage("notification opened");
  return page.focus();
}
