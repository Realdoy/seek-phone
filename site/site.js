// The sample call: the line being spoken fills the page, like live captions.
const card = document.getElementById("call"), audio = document.getElementById("audio"), play = document.getElementById("play");
const lines = [...card.querySelectorAll("li")], clock = document.getElementById("clock"), label = play.querySelector("span"), big = document.getElementById("now");
const show = () => {
  const t = audio.currentTime, now = lines.findLastIndex(l => t >= +l.dataset.at);
  clock.textContent = "0:" + String(Math.floor(t)).padStart(2, "0");
  lines.forEach((l, i) => l.classList.toggle("now-line", i === now));
  const said = lines[now].querySelector("span").textContent;
  if (big.textContent !== said) big.textContent = said;
  big.classList.toggle("me", lines[now].classList.contains("me"));
};
const end = () => { audio.pause(); audio.currentTime = 0; card.classList.remove("on"); label.textContent = play.dataset.play; clock.textContent = "0:00"; };
play.onclick = () => {
  if (card.classList.contains("on")) return end();
  card.classList.add("on"); label.textContent = play.dataset.stop; show();
  audio.play().catch(end);
};
audio.ontimeupdate = () => card.classList.contains("on") && show();
audio.onended = end;

for (const b of document.querySelectorAll(".copy")) b.onclick = async () => {
  const was = b.textContent, code = b.parentElement.querySelector("code");
  try { await navigator.clipboard.writeText(code.textContent); b.textContent = b.dataset.done; setTimeout(() => (b.textContent = was), 1800); }
  catch { getSelection().selectAllChildren(code); }
};

// The colour around the pages follows the page you are on
{
  const root = document.documentElement, meta = document.querySelector("meta[name=theme-color]");
  const eye = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    const [frame, on] = e.target.dataset.frame.split(" ");
    root.style.setProperty("--frame", frame); root.style.setProperty("--on", on || "#111"); root.style.setProperty("--hov", on ? "rgba(255,255,255,.14)" : "");
    if (meta) meta.content = frame;
  }), { rootMargin: "-45% 0px -54% 0px" });
  document.querySelectorAll("[data-frame]").forEach(s => eye.observe(s));
}
