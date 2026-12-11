const email = document.querySelector("#email").textContent;
const status = document.querySelector("#copy-status");

document.querySelector("#copy-email").addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(email);
    status.textContent = "이메일 주소를 복사했습니다.";
  } catch {
    const selection = window.getSelection();
    const range = document.createRange();
    range.selectNodeContents(document.querySelector("#email"));
    selection.removeAllRanges();
    selection.addRange(range);
    status.textContent = "선택된 이메일 주소를 복사해 주세요.";
  }
});

const releases = window.bbonyReleases ?? [];
const latest = releases[0];
const contents = document.querySelector("#releases");

if (latest) {
  const download = document.querySelector("#download");
  download.href = latest.url;
  download.hidden = false;
  const size = (latest.bytes / 1_000_000).toLocaleString("ko-KR", { maximumFractionDigits: 2 });
  document.querySelector("#version").textContent = `${latest.version} · ${latest.date} · ${size} MB`;

  for (const release of releases) {
    const entry = document.createElement("li");
    const link = document.createElement("a");
    link.href = release.url;
    link.textContent = `${release.version} APK`;
    entry.append(link, ` · ${release.date} · ${release.changes}`);
    contents.append(entry);
  }
}

const gallery = document.querySelector("#gallery");
for (const shot of window.bbonyScreenshots ?? []) {
  const card = document.createElement("figure");
  const image = document.createElement("img");
  image.src = shot.src;
  image.alt = shot.label;
  image.loading = "lazy";
  const label = document.createElement("figcaption");
  label.textContent = shot.label;
  card.append(image, label);
  gallery.append(card);
}
document.querySelector("#screenshots").hidden = gallery.children.length === 0;

if (window.bbonyWidgetVerification) {
  document.querySelector("#widget-verification").textContent = window.bbonyWidgetVerification;
}
