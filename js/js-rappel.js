document.querySelectorAll(".run-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const textarea = btn.previousElementSibling;
      try {
        eval(textarea.value);
      } catch(e) {
        const preview = btn.nextElementSibling;
        preview.textContent = "❌ Erreur : " + e.message;
      }
    });
  });