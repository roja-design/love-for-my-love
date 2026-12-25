const openHeartButton = document.querySelector("#open-heart");
const loveLetter = document.querySelector("#love-letter");
const shareButton = document.querySelector("#share-button");
const shareStatus = document.querySelector("#share-status");
const heartsContainer = document.querySelector("#hearts");

openHeartButton.addEventListener("click", () => {
  loveLetter.classList.add("visible");
  loveLetter.setAttribute("aria-hidden", "false");
  loveLetter.scrollIntoView({ behavior: "smooth", block: "center" });
  createHearts(18);
});

shareButton.addEventListener("click", async () => {
  const shareData = {
    title: "A little love note for you",
    text: "I made this little corner of the internet for you. ♡",
    url: window.location.href,
  };

  try {
    if (navigator.share) {
      await navigator.share(shareData);
      shareStatus.textContent = "Love sent!";
    } else {
      await copyLink(window.location.href);
      shareStatus.textContent = "Link copied — share it with someone special!";
    }
  } catch (error) {
    if (error.name !== "AbortError") {
      shareStatus.textContent =
        "Your browser couldn't share this link. You can copy it from the address bar.";
    }
  }
});

async function copyLink(text) {
  if (navigator.clipboard) {
    await navigator.clipboard.writeText(text);
    return;
  }

  const temporaryInput = document.createElement("textarea");
  temporaryInput.value = text;
  temporaryInput.style.position = "fixed";
  temporaryInput.style.opacity = "0";
  document.body.appendChild(temporaryInput);
  temporaryInput.select();

  if (!document.execCommand("copy")) {
    temporaryInput.remove();
    throw new Error("Copy failed");
  }

  temporaryInput.remove();
}

function createHearts(count) {
  for (let index = 0; index < count; index += 1) {
    const heart = document.createElement("span");
    heart.className = "floating-heart";
    heart.textContent = "♥";
    heart.style.left = `${Math.random() * 100}%`;
    heart.style.fontSize = `${12 + Math.random() * 24}px`;
    heart.style.animationDelay = `${Math.random() * 0.8}s`;
    heart.style.animationDuration = `${3 + Math.random() * 2}s`;
    heartsContainer.appendChild(heart);

    heart.addEventListener("animationend", () => heart.remove());
  }
}
