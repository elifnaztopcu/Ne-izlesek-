function updateArchiveLanguage() {
  document.documentElement.lang = language;
  document.title = language === "en" ? "Watched films — Ne İzlesek?" : "İzlediklerim — Ne İzlesek?";
  document.querySelectorAll("[data-i18n]").forEach(el => { el.textContent = t(el.dataset.i18n); });
  document.querySelectorAll("[data-language]").forEach(button => button.setAttribute("aria-pressed", String(button.dataset.language === language)));
  const english = language === "en";
  document.querySelector("#archive-help").textContent = english ? "Films you mark as watched appear here." : "Önerilerde izledim dediğin filmler burada saklanır.";
  document.querySelector("#feedback-label").textContent = english ? "TELL US" : "BİZE SÖYLE";
  document.querySelector("#feedback-title").textContent = english ? "Did the suggestion work?" : "Öneri tuttu mu?";
  document.querySelector("#feedback-copy").textContent = english ? "Tell us what we could improve. No name or email needed." : "Ne izlediğini ve uygulamada neyi değiştireceğimizi yaz. İsim ya da e-posta gerekmez.";
  document.querySelector("#feedback-message").placeholder = english ? "What could be improved?" : "Öneri tuttu mu? Ne eksikti?";
  document.querySelector(".feedback-button").textContent = t("send");
  document.querySelector("#feedback-status").textContent = english ? "Your feedback is sent anonymously." : "Anonim geri bildirimin e-postayla iletilir.";
  renderArchive();
}
document.querySelectorAll("[data-language]").forEach(button => button.addEventListener("click", () => {
  language = button.dataset.language;
  storageWrite("neizlesek.language.v1", language);
  updateArchiveLanguage();
}));
const archiveFeedbackDialog = document.querySelector("#feedback-dialog");
document.querySelector("#feedback-toggle").addEventListener("click", () => archiveFeedbackDialog.showModal());
document.querySelector("#feedback-close").addEventListener("click", () => archiveFeedbackDialog.close());
updateArchiveLanguage();
