document.querySelectorAll(".run-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const textarea = btn.previousElementSibling;
      const preview  = btn.nextElementSibling;
      preview.innerHTML = textarea.value;
    });
  });