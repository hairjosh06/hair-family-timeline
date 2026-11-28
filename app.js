(() => {
  const family = window.FAMILY;
  if (!family) return;

  const escapeText = (value) => String(value ?? "").replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;").replaceAll("\'", "&#39;");
  const peopleGrid = document.getElementById("people-grid");
  if (peopleGrid) {
    const peopleCards = family.people.map((person, index) => `
      <a class="person-card" href="person.html?id=${encodeURIComponent(person.id)}">
        <span class="card-number">0${index + 1}</span>
        <span class="portrait-wrap"><img src="${escapeText(person.portrait)}" alt="Category cover for ${escapeText(person.name)}" loading="lazy"></span>
        <span class="person-card-bottom"><span class="person-name">${escapeText(person.name)}</span><span class="card-arrow" aria-hidden="true">↗</span></span>
        <span class="card-memory-count">${family.memories.filter(m => m.person === person.id).length} memories</span>
      </a>
    `).join("");
    const collectionCards = (family.collections || []).map(collection => `
      <a class="person-card collection-card" href="person.html?id=${encodeURIComponent(collection.id)}">
        <span class="card-number">✿</span>
        <span class="portrait-wrap"><img src="${escapeText(collection.portrait)}" alt="Cover photo for ${escapeText(collection.name)}" loading="lazy"></span>
        <span class="person-card-bottom"><span class="person-name">${escapeText(collection.name)}</span><span class="card-arrow" aria-hidden="true">↗</span></span>
        <span class="card-memory-count">${family.memories.filter(m => m.person === collection.id).length} group pictures</span>
      </a>
    `).join("");
    peopleGrid.innerHTML = peopleCards + collectionCards;
    const count = document.getElementById("family-count");
    if (count) count.textContent = `${family.people.length} people`;
  }

  const personRoot = document.getElementById("person-page");
  if (!personRoot) return;
  const personId = new URLSearchParams(window.location.search).get("id");
  const person = family.people.find(p => p.id === personId) || (family.collections || []).find(c => c.id === personId);
  if (!person) {
    personRoot.innerHTML = `<section class="not-found"><p class="eyebrow">Album page</p><h1>We couldn't find that person.</h1><a class="button button-dark" href="index.html#family">Return to the family</a></section>`;
    return;
  }
  document.title = `${person.name} | Angel & Joel Hair Family Timeline`;
  const isCollection = Boolean((family.collections || []).some(c => c.id === person.id));
  const memories = family.memories.filter(m => m.person === person.id).sort((a, b) => Number(a.year) - Number(b.year));
  const years = [...new Set(memories.map(m => m.year))];
  const timelineHtml = years.length ? years.map((year, index) => `
    <section class="year-group">
      <div class="year-heading"><span class="year-dot"></span><h3>${escapeText(year)}</h3><span class="year-rule"></span><span class="year-index">${String(index + 1).padStart(2, "0")}</span></div>
      <div class="memory-grid">${memories.filter(m => String(m.year) === String(year)).map(memoryCard).join("")}</div>
    </section>
  `).join("") : `<p class="empty-note">No memories have been added yet. This is a good place to begin collecting the stories behind the photos.</p>`;
  personRoot.innerHTML = `
    <section class="person-hero">
      <div class="person-portrait-frame"><img src="${escapeText(person.portrait)}" alt="${isCollection ? "Family Group Pictures cover" : "Category cover"} for ${escapeText(person.name)}"></div>
      <div class="person-hero-copy"><a class="back-link" href="index.html#family">← Back to all family</a><p class="eyebrow">${isCollection ? "A shared family album" : "A life in moments"}</p><h1>${escapeText(person.name)}</h1><p class="person-bio">${escapeText(person.bio)}</p><span class="memory-total">${memories.length} ${isCollection ? "group pictures" : "memories"} in this album</span></div>
    </section>
    <section class="timeline-section"><div class="section-heading"><div><p class="eyebrow">Photos, videos &amp; stories</p><h2>The timeline</h2></div><span class="timeline-flower" aria-hidden="true">✳</span></div><div class="timeline">${timelineHtml}</div></section>
  `;
  wirePhotoDialog(personRoot);

  function memoryCard(memory) {
    if (memory.type === "video" && memory.youtubeId) {
      const videoId = encodeURIComponent(memory.youtubeId);
      return `<article class="memory-card video-card"><div class="video-wrap"><iframe src="https://www.youtube-nocookie.com/embed/${videoId}" title="YouTube video: ${escapeText(memory.caption)}" loading="lazy" referrerpolicy="strict-origin-when-cross-origin" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe></div><p class="memory-caption">${escapeText(memory.caption)}</p><span class="media-tag">Video</span></article>`;
    }
    return `<article class="memory-card"><button class="memory-open" type="button" data-src="${escapeText(memory.src)}" data-caption="${escapeText(memory.caption)}"><img src="${escapeText(memory.src)}" alt="${escapeText(memory.caption)}" loading="lazy"><span class="zoom-hint" aria-hidden="true">＋ View photo</span></button><p class="memory-caption">${escapeText(memory.caption)}</p><span class="media-tag">Photo</span></article>`;
  }

  function wirePhotoDialog(root) {
    const dialog = document.getElementById("photo-dialog");
    if (!dialog) return;
    const image = document.getElementById("dialog-image");
    const caption = document.getElementById("dialog-caption");
    root.querySelectorAll(".memory-open").forEach(button => button.addEventListener("click", () => {
      image.src = button.dataset.src;
      image.alt = button.dataset.caption;
      caption.textContent = button.dataset.caption;
      dialog.showModal();
    }));
    dialog.querySelector(".dialog-close").addEventListener("click", () => dialog.close());
    dialog.addEventListener("click", event => { if (event.target === dialog) dialog.close(); });
  }
})();
