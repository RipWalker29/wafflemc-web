// Add the real server address and community invite before publishing.
const SERVER_IP = "";
const DISCORD_INVITE = "";

const addressElement = document.querySelector("#server-address");
const copyButton = document.querySelector("#copy-address");
const communityLink = document.querySelector("#community-link");
const discordLink = document.querySelector("#discord-link");

if (SERVER_IP) {
  addressElement.textContent = SERVER_IP;
  copyButton.disabled = false;
}

if (DISCORD_INVITE) {
  communityLink.href = DISCORD_INVITE;
  discordLink.href = DISCORD_INVITE;
  discordLink.target = "_blank";
  discordLink.rel = "noopener noreferrer";
}

copyButton.addEventListener("click", async () => {
  if (!SERVER_IP) return;

  try {
    await navigator.clipboard.writeText(SERVER_IP);
    copyButton.innerHTML = '¡COPIADA! <span aria-hidden="true">✓</span>';
    window.setTimeout(() => {
      copyButton.innerHTML = 'COPIAR IP <span aria-hidden="true">▣</span>';
    }, 1800);
  } catch (error) {
    copyButton.textContent = "NO SE PUDO COPIAR";
    console.error("No se pudo copiar la dirección del servidor.", error);
  }
});
