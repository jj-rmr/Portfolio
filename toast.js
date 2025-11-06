document.addEventListener("DOMContentLoaded", () => {
  if (window.location.pathname.endsWith("index.html") || window.location.pathname === "/") {
    const container = document.getElementById('loading-toast-container');

    const toast = document.createElement('div');
    toast.classList.add('toast', 'static');
    toast.textContent = "Open in desktop or landscape mode since it doesn't currently respond well to mobile or vertical screen sizes.";

    container.appendChild(toast);

    setTimeout(() => {
      toast.remove();
    }, 3000);
  }
});

function showToast(message, type = 'default') {
  const container = document.getElementById('toast-container');

  const toast = document.createElement('div');
  toast.classList.add('toast', type);
  toast.textContent = message;

  container.appendChild(toast);

  setTimeout(() => {
    toast.remove();
  }, 3000);
}

function redirectWithToast(message, type, url, delay = 2000, mode = "") {
  showToast(message, type);

  setTimeout(() => {
    if (mode === "newtab") {
      window.open(url, "_blank");
    } else {
      window.location.href = url;
    }
  }, delay);
}