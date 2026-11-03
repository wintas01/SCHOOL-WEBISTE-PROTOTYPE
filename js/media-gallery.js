/* Editable image and video catalog for the Media gallery pages. */
(() => {
  'use strict';

  // Add a record here when a new photo is added to assets/.
  // Each tag becomes a filter button; use the same spelling to group media.
  const photos = [
    {
      src: 'assets/komu-campus-building.jpeg',
      alt: 'Kingsley Ozumba Mbadiwe University campus building',
      tags: ['HM']
    },
    {
      src: 'assets/vice-chancellor-frances-chukwukere.png.jpeg',
      alt: 'Professor Frances Ngozi Chukwukere, Vice-Chancellor of KOMU',
      tags: ['HM']
    },
    {
      src: 'assets/vice-chancellor-portrait.jpg',
      alt: 'Portrait of KOMU Vice-Chancellor Professor Frances Ngozi Chukwukere',
      tags: ['HM']
    },
    {
      src: 'assets/news-postutme-2026.png',
      alt: 'KOMU 2026/2027 supplementary Post-UTME and Direct Entry screening notice',
      tags: ['Programmes']
    },
    {
      src: 'assets/news-blended-learning.png',
      alt: 'KOMU students attending a blended-learning lecture',
      tags: ['Programmes']
    }
  ];

  // Add a record here when a new video is added to assets/.
  const videos = [
    {
      src: 'assets/komu-hero-original.mp4',
      poster: 'assets/hero-start-frame.jpg',
      title: 'KOMU Building Animation',
      tags: ['HM']
    }
  ];

  const renderFilters = (container, items, grid) => {
    if (!container || !grid) return;
    const tags = [...new Set(items.flatMap(item => item.tags || []))];
    const filters = ['All', ...tags];
    filters.forEach((tag, index) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'media-gallery-filter';
      button.textContent = tag;
      button.setAttribute('aria-pressed', String(index === 0));
      button.addEventListener('click', () => {
        container.querySelectorAll('.media-gallery-filter').forEach(filter => {
          filter.setAttribute('aria-pressed', String(filter === button));
        });
        grid.querySelectorAll('.media-gallery-card').forEach(card => {
          const cardTags = card.dataset.tags.split('|');
          card.hidden = tag !== 'All' && !cardTags.includes(tag);
        });
      });
      container.append(button);
    });
  };

  const photoGallery = document.querySelector('#photo-gallery');
  if (photoGallery) {
    photos.forEach((photo, index) => {
      const card = document.createElement('article');
      card.className = 'media-gallery-card';
      card.dataset.tags = (photo.tags || []).join('|');
      card.dataset.src = photo.src;
      card.dataset.alt = photo.alt;
      card.dataset.mediaType = 'image';
      card.style.setProperty('--gallery-delay', `${Math.min(index, 6) * 110}ms`);
      const trigger = document.createElement('button');
      trigger.type = 'button';
      trigger.className = 'media-gallery-open';
      trigger.setAttribute('aria-label', `View image: ${photo.alt}`);
      const image = document.createElement('img');
      image.src = photo.src;
      image.alt = photo.alt;
      image.loading = 'lazy';
      trigger.append(image);
      card.append(trigger);
      photoGallery.append(card);
    });
    renderFilters(document.querySelector('#photo-gallery-filters'), photos, photoGallery);
    if (!photos.length) {
      const empty = document.createElement('p');
      empty.className = 'media-gallery-empty';
      empty.textContent = 'There are no photos in the gallery yet.';
      photoGallery.append(empty);
    }
  }

  const videoGallery = document.querySelector('#video-gallery');
  if (videoGallery) {
    videos.forEach((videoInfo, index) => {
      const card = document.createElement('article');
      card.className = 'media-gallery-card';
      card.dataset.tags = (videoInfo.tags || []).join('|');
      card.dataset.src = videoInfo.src;
      card.dataset.alt = videoInfo.title;
      card.dataset.poster = videoInfo.poster || '';
      card.dataset.mediaType = 'video';
      card.style.setProperty('--gallery-delay', `${Math.min(index, 6) * 110}ms`);
      const trigger = document.createElement('button');
      trigger.type = 'button';
      trigger.className = 'media-gallery-open media-gallery-video-open';
      trigger.setAttribute('aria-label', `Play video: ${videoInfo.title}`);
      if (videoInfo.poster) {
        const poster = document.createElement('img');
        poster.src = videoInfo.poster;
        poster.alt = '';
        poster.loading = 'lazy';
        trigger.append(poster);
      }
      card.append(trigger);
      videoGallery.append(card);
    });
    renderFilters(document.querySelector('#video-gallery-filters'), videos, videoGallery);
    if (!videos.length) {
      const empty = document.createElement('p');
      empty.className = 'media-gallery-empty';
      empty.textContent = 'There are no videos in the gallery yet.';
      videoGallery.append(empty);
    }
  }

  const viewer = document.querySelector('#media-viewer');
  const viewerStage = document.querySelector('#media-viewer-stage');
  const downloadLink = document.querySelector('#media-viewer-download');
  const closeButton = viewer?.querySelector('.media-viewer-close');
  const previousButton = viewer?.querySelector('.media-viewer-previous');
  const nextButton = viewer?.querySelector('.media-viewer-next');
  const gallery = photoGallery || videoGallery;
  let activeCards = [];
  let activeIndex = -1;
  let returnFocus = null;

  const closeViewer = () => {
    if (viewer?.open) viewer.close();
  };

  const showMedia = index => {
    if (!viewer || !viewerStage || !downloadLink || !activeCards.length) return;
    activeIndex = (index + activeCards.length) % activeCards.length;
    const card = activeCards[activeIndex];
    const src = card.dataset.src;
    const type = card.dataset.mediaType;
    viewerStage.replaceChildren();
    if (type === 'video') {
      const video = document.createElement('video');
      video.className = 'media-viewer-video-player';
      video.controls = true;
      video.autoplay = true;
      video.playsInline = true;
      video.preload = 'metadata';
      video.setAttribute('aria-label', card.dataset.alt);
      if (card.dataset.poster) video.poster = card.dataset.poster;
      const source = document.createElement('source');
      source.src = src;
      source.type = 'video/mp4';
      video.append(source);
      viewerStage.append(video);
    } else {
      const image = document.createElement('img');
      image.className = 'media-viewer-image';
      image.src = src;
      image.alt = card.dataset.alt;
      viewerStage.append(image);
    }
    const fileName = decodeURIComponent(src.split('/').pop() || 'media');
    downloadLink.href = src;
    downloadLink.download = fileName;
    downloadLink.textContent = type === 'video' ? 'Download video' : 'Download image';
    const multipleItems = activeCards.length > 1;
    if (previousButton) previousButton.hidden = !multipleItems;
    if (nextButton) nextButton.hidden = !multipleItems;
  };

  if (viewer && gallery && viewerStage && downloadLink) {
    gallery.addEventListener('click', event => {
      const trigger = event.target.closest('.media-gallery-open');
      if (!trigger) return;
      const card = trigger.closest('.media-gallery-card');
      activeCards = [...gallery.querySelectorAll('.media-gallery-card:not([hidden])')];
      activeIndex = activeCards.indexOf(card);
      if (activeIndex < 0) return;
      returnFocus = trigger;
      showMedia(activeIndex);
      viewer.showModal();
    });

    closeButton?.addEventListener('click', closeViewer);
    previousButton?.addEventListener('click', () => showMedia(activeIndex - 1));
    nextButton?.addEventListener('click', () => showMedia(activeIndex + 1));
    viewer.addEventListener('click', event => {
      if (event.target === viewer) closeViewer();
    });
    viewer.addEventListener('close', () => {
      viewerStage.replaceChildren();
      returnFocus?.focus();
    });
    viewer.addEventListener('keydown', event => {
      if (event.key === 'ArrowLeft' && activeCards.length > 1) showMedia(activeIndex - 1);
      if (event.key === 'ArrowRight' && activeCards.length > 1) showMedia(activeIndex + 1);
    });
  }
})();
