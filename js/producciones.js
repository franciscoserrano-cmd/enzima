
(async function(){
  const dataUrl = 'data/producciones.json';
  let productions = [];

  try {
    const res = await fetch(dataUrl);
    productions = await res.json();
  } catch (e) {
    console.error('Error loading productions data:', e);
    return;
  }

  const gallery = document.getElementById('productions-gallery');
  if (!gallery) return;

  function getDelayClass(index) {
    const delayMap = ['delay-1', 'delay-2', 'delay-3', 'delay-2', 'delay-3', 'delay-4', 'delay-3'];
    return delayMap[index % delayMap.length];
  }

  function resetCardAnimation(card, index, useReveal = false, animate = true) {
    if (useReveal) {
      card.className = `image disclose ${getDelayClass(index)}`;
      card.classList.remove('show');
    } else {
      card.className = animate ? 'image show' : 'image';
    }
    card.classList.remove('observed');
    card.style.opacity = '';
    card.style.transform = '';
  }

  function createCard(p, index, useReveal = false, animate = true) {
    const div = document.createElement('div');
    resetCardAnimation(div, index, useReveal, animate);
    div.setAttribute('data-name', p.category);
    div.setAttribute('data-id', p.id);

    const span = document.createElement('span');
    const img = document.createElement('img');
    img.src = p.thumb;
    img.alt = p.title;
    span.appendChild(img);

    const meta = document.createElement('div');
    meta.className = 'production-meta';
    const h3 = document.createElement('h3');
    h3.textContent = p.title + ' (' + p.year + ')';

    meta.appendChild(h3);
    if (p.video) {
      const videoLink = document.createElement('a');
      videoLink.className = 'production-video-link';
      videoLink.href = p.video;
      videoLink.target = '_blank';
      videoLink.rel = 'noopener noreferrer';
      videoLink.setAttribute('aria-label', `Ver video: ${p.title}`);

      videoLink.textContent = '▶ Ver video';
      videoLink.addEventListener('click', (event) => event.stopPropagation());

      meta.appendChild(videoLink);
    }

    div.appendChild(span);
    div.appendChild(meta);

    // click opens modal
    div.addEventListener('click', () => openModal(p));

    return div;
  }

  const filterItem = document.querySelector('.items');
  function renderGallery(filterName = 'all', useReveal = false, animate = true) {
    gallery.innerHTML = '';
    const filteredProductions = filterName === 'all'
      ? productions
      : productions.filter((p) => p.category === filterName);

    filteredProductions.forEach((p, index) => gallery.appendChild(createCard(p, index, useReveal, animate)));

    if (useReveal) {
      requestAnimationFrame(() => {
        if (window.observeReveals) {
          window.observeReveals();
        }
      });
    }
  }

  function applyFilter(filterName) {
    renderGallery(filterName, true, false);
  }

  renderGallery('all', true, false);

  if (filterItem) {
    filterItem.addEventListener('click', (ev)=>{
      const target = ev.target;
      if (!target.classList.contains('item')) return;

      const currentActive = filterItem.querySelector('.active');
      if (currentActive === target) return;

      if (currentActive) {
        currentActive.classList.remove('active');
      }
      target.classList.add('active');
      const filterName = target.getAttribute('data-name');
      applyFilter(filterName);
    });
  }

  let modalEl = document.getElementById('productions-modal');
  if (!modalEl) {
    modalEl = document.createElement('div');
    modalEl.id = 'productions-modal';
    modalEl.className = 'productions-modal';
    modalEl.innerHTML = `
      <div class="productions-modal-inner">
        <button class="modal-close" aria-label="Cerrar">✕</button>
        <div class="modal-media"><img src="" alt="" /></div>
        <div class="modal-info">
          <h2 class="modal-title"></h2>
          <p class="modal-desc"></p>
          <a class="modal-video-link" target="_blank" rel="noopener noreferrer" hidden></a>
        </div>
      </div>
    `;
    document.body.appendChild(modalEl);
    modalEl.style.display = 'none';
  }

  const modalImg = modalEl.querySelector('.modal-media img');
  const modalTitle = modalEl.querySelector('.modal-title');
  const modalDesc = modalEl.querySelector('.modal-desc');
  const modalVideoLink = modalEl.querySelector('.modal-video-link');
  const modalClose = modalEl.querySelector('.modal-close');

  function openModal(p){
    modalImg.src = p.image || p.thumb;
    modalImg.alt = p.title;
    modalTitle.textContent = p.title + ' — ' + p.year;
    modalDesc.textContent = p.description || '';
    modalVideoLink.hidden = !p.video;
    if (p.video) {
      modalVideoLink.href = p.video;
      modalVideoLink.textContent = '▶ Ver video';
      modalVideoLink.setAttribute('aria-label', `Ver video: ${p.title}`);
    } else {
      modalVideoLink.removeAttribute('href');
      modalVideoLink.removeAttribute('aria-label');
    }
    modalEl.style.display = 'flex';
    document.body.style.overflow = 'hidden';
  }

  function closeModal(){
    modalEl.style.display = 'none';
    document.body.style.overflow = '';
  }

  modalClose.addEventListener('click', closeModal);
  modalEl.addEventListener('click', (ev)=>{
    if (ev.target === modalEl) closeModal();
  });

})();
