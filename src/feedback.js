const feedbackForm = document.querySelector("#feedback-form");
const feedbackStatus = document.querySelector("#feedback-status");
feedbackForm.addEventListener("submit", async event => {
  event.preventDefault();
  const button = feedbackForm.querySelector("button");
  button.disabled = true;
  button.textContent = t("sending");
  feedbackStatus.dataset.state = "loading";
  feedbackStatus.textContent = t("sendingStatus");
  try {
    const response = await fetch("https://api.web3forms.com/submit", { method: "POST", body: new FormData(feedbackForm) });
    const data = await response.json();
    if (!response.ok || !data.success) throw new Error("Feedback failed");
    feedbackForm.reset();
    feedbackStatus.textContent = t("sent");
    feedbackStatus.dataset.state = "success";
  } catch {
    feedbackStatus.textContent = t("sendError");
    feedbackStatus.dataset.state = "error";
  } finally {
    button.disabled = false;
    button.textContent = t("send");
  }
});
