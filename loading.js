setTimeout(() => {
  const loading = document.getElementById("loading");

  loading.classList.add("fade-out");
  loading.classList.add("stopped");
  window.scrollTo({ top: 0, behavior: "instant" });
  
  document.body.classList.remove("loading");
  document.body.classList.add("show-content");

  setTimeout(() => loading.remove(), 600);
}, 3000);