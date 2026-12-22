(function () {
  'use strict';

  var WEDDING_CONFIG = {
    coupleTitle: 'The Wedding of Shirly & Eko',
    targetDateISO: '2027-12-12T08:00:00+07:00',
    eventEndISO: '2027-12-12T15:00:00+07:00',
    location: 'Pendopo Agung Taman Sriwedari, Jl. Brigjen Slamet Riyadi No. 275, Surakarta',
    storageKey: 'shirly_eko_rsvp_v1',
    baseHadir: 0,
    baseTidak: 0
  };

  function setHidden(el, shouldHide) {
    if (!el) return;
    if (shouldHide) {
      el.setAttribute('hidden', '');
    } else {
      el.removeAttribute('hidden');
    }
  }

  /* --------------------------------------------------------------------------
     Toast Notification Helper
     -------------------------------------------------------------------------- */
  var toastEl = document.getElementById('toast');
  var toastTimer = null;

  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add('is-visible');
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toastEl.classList.remove('is-visible');
    }, 2600);
  }

  /* --------------------------------------------------------------------------
     Guest Name Personalization (?to=... or ?kepada=...)
     -------------------------------------------------------------------------- */
  function initGuestName() {
    var guestEl = document.getElementById('guest-name');
    if (!guestEl) return;
    var params = new URLSearchParams(window.location.search);
    var rawName = params.get('to') || params.get('kepada') || '';
    var cleaned = rawName.trim().slice(0, 80);
    if (cleaned) {
      guestEl.textContent = cleaned;
    }
  }

  /* --------------------------------------------------------------------------
     Background Music Controller (HTML5 <audio> looping user track)
     -------------------------------------------------------------------------- */
  var bgMusic = document.getElementById('bg-music');
  var audioBtn = document.getElementById('audio-toggle');
  var audioIconOn = document.getElementById('audio-icon-on');
  var audioIconOff = document.getElementById('audio-icon-off');
  var isPlaying = false;

  function syncAudioUI(playing) {
    isPlaying = playing;
    if (!audioBtn) return;
    audioBtn.setAttribute('aria-pressed', String(playing));
    audioBtn.setAttribute('aria-label', playing ? 'Jeda musik latar' : 'Putar musik latar');
    audioBtn.classList.toggle('is-playing', playing);
    setHidden(audioIconOn, !playing);
    setHidden(audioIconOff, playing);
  }

  function startMusic() {
    if (!bgMusic) {
      syncAudioUI(false);
      return Promise.resolve(false);
    }
    bgMusic.loop = true;
    bgMusic.volume = 0.75;
    var playPromise = bgMusic.play();
    if (playPromise && typeof playPromise.then === 'function') {
      return playPromise
        .then(function () {
          syncAudioUI(true);
          return true;
        })
        .catch(function () {
          syncAudioUI(false);
          return false;
        });
    }
    var playingNow = !bgMusic.paused;
    syncAudioUI(playingNow);
    return Promise.resolve(playingNow);
  }

  function pauseMusic() {
    if (bgMusic && !bgMusic.paused) {
      bgMusic.pause();
    }
    syncAudioUI(false);
  }

  function initAudioToggle() {
    syncAudioUI(false);
    if (bgMusic) {
      bgMusic.loop = true;
      bgMusic.addEventListener('play', function () {
        syncAudioUI(true);
      });
      bgMusic.addEventListener('pause', function () {
        syncAudioUI(false);
      });
      bgMusic.addEventListener('error', function () {
        syncAudioUI(false);
        showToast('File musik latar gagal dimuat');
      });
    }
    if (!audioBtn) return;
    audioBtn.addEventListener('click', function () {
      if (isPlaying) {
        pauseMusic();
        showToast('Musik latar dijeda');
      } else {
        startMusic().then(function (ok) {
          if (ok) {
            showToast('Musik latar diputar');
          } else {
            showToast('Ketuk lagi untuk memutar musik');
          }
        });
      }
    });
  }

  /* --------------------------------------------------------------------------
     Split-Door Gunungan Opening Cover ("Buka Undangan")
     -------------------------------------------------------------------------- */
  var coverSplash = document.getElementById('cover-splash');
  var openBtn = document.getElementById('open-invitation-btn');
  var heroHeader = document.getElementById('hero-couple-header');
  var floatingUI = document.getElementById('floating-ui');
  var isOpened = false;

  function openInvitation(options) {
    var opts = options || {};
    if (isOpened) return;
    isOpened = true;

    document.body.classList.remove('is-locked');

    if (opts.autoplayMusic) {
      startMusic();
    }

    if (coverSplash) {
      if (opts.instant) {
        coverSplash.classList.add('is-opening', 'is-done');
      } else {
        coverSplash.classList.add('is-opening');
        setTimeout(function () {
          coverSplash.classList.add('is-done');
        }, 1250);
      }
    }

    if (heroHeader) {
      requestAnimationFrame(function () {
        heroHeader.classList.add('is-revealed');
      });
    }

    if (floatingUI) {
      floatingUI.classList.remove('is-hidden');
    }

    initScrollObservers();

    if (opts.scrollToId) {
      var targetEl = document.getElementById(opts.scrollToId);
      if (targetEl) {
        setTimeout(function () {
          targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 120);
      }
    }
  }

  function initCoverDoors() {
    if (openBtn) {
      openBtn.addEventListener('click', function () {
        openInvitation({ autoplayMusic: true });
      });
    }

    var hash = window.location.hash ? window.location.hash.slice(1) : '';
    if (hash && hash !== 'cover-splash' && document.getElementById(hash)) {
      openInvitation({ autoplayMusic: false, instant: true, scrollToId: hash });
    }
  }

  /* --------------------------------------------------------------------------
     Ornamental Live Countdown Timer
     -------------------------------------------------------------------------- */
  function initCountdown() {
    var daysEl = document.getElementById('cd-days');
    var hoursEl = document.getElementById('cd-hours');
    var minutesEl = document.getElementById('cd-minutes');
    var secondsEl = document.getElementById('cd-seconds');
    var statusEl = document.getElementById('countdown-status');

    if (!daysEl || !hoursEl || !minutesEl || !secondsEl) return;

    var targetTime = Date.parse(WEDDING_CONFIG.targetDateISO);
    var endTime = Date.parse(WEDDING_CONFIG.eventEndISO);
    var timerId = null;

    function pad2(n) {
      return n < 10 ? '0' + n : String(n);
    }

    function tick() {
      var now = Date.now();
      var diff = targetTime - now;

      if (diff <= 0) {
        daysEl.textContent = '00';
        hoursEl.textContent = '00';
        minutesEl.textContent = '00';
        secondsEl.textContent = '00';
        if (statusEl) {
          setHidden(statusEl, false);
          statusEl.textContent = now <= endTime
            ? 'Hari Bahagia Sedang Berlangsung!'
            : 'Terima kasih telah menjadi bagian dari hari bahagia kami!';
        }
        if (timerId) {
          clearInterval(timerId);
          timerId = null;
        }
        return;
      }

      var totalSeconds = Math.floor(diff / 1000);
      var days = Math.floor(totalSeconds / 86400);
      var hours = Math.floor((totalSeconds % 86400) / 3600);
      var minutes = Math.floor((totalSeconds % 3600) / 60);
      var seconds = totalSeconds % 60;

      daysEl.textContent = pad2(days);
      hoursEl.textContent = pad2(hours);
      minutesEl.textContent = pad2(minutes);
      secondsEl.textContent = pad2(seconds);
    }

    tick();
    timerId = setInterval(tick, 1000);
  }

  /* --------------------------------------------------------------------------
     Save to Calendar (.ics)
     -------------------------------------------------------------------------- */
  function initCalendarDownload() {
    var btn = document.getElementById('download-ics-btn');
    if (!btn) return;
    btn.addEventListener('click', function () {
      var icsContent = [
        'BEGIN:VCALENDAR',
        'VERSION:2.0',
        'PRODID:-//ShirlyEkoWedding//ID',
        'CALSCALE:GREGORIAN',
        'BEGIN:VEVENT',
        'UID:shirly-eko-20271212@wedding-invitation',
        'DTSTAMP:20261222T130000Z',
        'DTSTART:20271212T010000Z',
        'DTEND:20271212T080000Z',
        'SUMMARY:The Wedding of Shirly & Eko',
        'DESCRIPTION:Akad Nikah (08:00 - 10:00 WIB) & Resepsi Pernikahan (11:00 WIB - Selesai) Shirly Ayu Pratiwi & Eko Budi Santoso.',
        'LOCATION:' + WEDDING_CONFIG.location,
        'END:VEVENT',
        'END:VCALENDAR'
      ].join('\r\n');

      var blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
      var url = URL.createObjectURL(blob);
      var link = document.createElement('a');
      link.href = url;
      link.download = 'The-Wedding-of-Shirly-Eko.ics';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      setTimeout(function () {
        URL.revokeObjectURL(url);
      }, 1000);
      showToast('Jadwal acara disimpan ke kalender (.ics)');
    });
  }

  /* --------------------------------------------------------------------------
     Clipboard Copy for Bank Accounts
     -------------------------------------------------------------------------- */
  function execCommandCopy(text) {
    var ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.top = '-9999px';
    ta.style.left = '-9999px';
    ta.style.opacity = '0';
    document.body.appendChild(ta);

    var selection = document.getSelection();
    var prevRange = selection && selection.rangeCount > 0 ? selection.getRangeAt(0) : null;

    ta.focus();
    ta.select();
    ta.setSelectionRange(0, text.length);

    var success = false;
    try {
      success = document.execCommand('copy');
    } catch (e) {
      success = false;
    }

    document.body.removeChild(ta);
    if (prevRange && selection) {
      selection.removeAllRanges();
      selection.addRange(prevRange);
    }
    return success;
  }

  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text)
        .then(function () { return true; })
        .catch(function () { return execCommandCopy(text); });
    }
    return Promise.resolve(execCommandCopy(text));
  }

  function initCopyButtons() {
    var copyButtons = document.querySelectorAll('.copy-btn');
    copyButtons.forEach(function (btn) {
      var resetTimer = null;
      var labelSpan = btn.querySelector('.copy-label');
      var iconCopy = btn.querySelector('.copy-icon-copy');
      var iconCheck = btn.querySelector('.copy-icon-check');
      var originalText = labelSpan ? labelSpan.textContent : 'Salin Nomor Rekening';

      btn.addEventListener('click', function () {
        var textToCopy = btn.getAttribute('data-copy') || '';
        var itemLabel = btn.getAttribute('data-copy-label') || 'Nomor Rekening';
        if (!textToCopy) return;

        copyText(textToCopy).then(function (ok) {
          if (ok) {
            if (labelSpan) labelSpan.textContent = 'Tersalin!';
            setHidden(iconCopy, true);
            setHidden(iconCheck, false);
            btn.classList.add('is-copied');
            showToast(itemLabel + ' berhasil disalin: ' + textToCopy);

            if (resetTimer) clearTimeout(resetTimer);
            resetTimer = setTimeout(function () {
              if (labelSpan) labelSpan.textContent = originalText;
              setHidden(iconCopy, false);
              setHidden(iconCheck, true);
              btn.classList.remove('is-copied');
            }, 2000);
          } else {
            showToast('Salin manual: ' + textToCopy);
          }
        });
      });
    });
  }

  /* --------------------------------------------------------------------------
     Gallery Lightbox Modal
     -------------------------------------------------------------------------- */
  function initLightbox() {
    var items = Array.prototype.slice.call(document.querySelectorAll('.gallery-frame'));
    var modal = document.getElementById('lightbox');
    var modalImg = document.getElementById('lightbox-img');
    var modalCaption = document.getElementById('lightbox-caption');
    var closeBtn = document.getElementById('lightbox-close');
    var prevBtn = document.getElementById('lightbox-prev');
    var nextBtn = document.getElementById('lightbox-next');

    if (!items.length || !modal || !modalImg) return;

    var currentIndex = 0;
    var lastTrigger = null;

    function renderSlide(idx) {
      currentIndex = (idx + items.length) % items.length;
      var img = items[currentIndex].querySelector('img');
      if (!img) return;
      modalImg.src = img.getAttribute('src') || '';
      modalImg.alt = img.getAttribute('alt') || '';
      if (modalCaption) {
        modalCaption.textContent = img.getAttribute('alt') || '';
      }
    }

    function openModal(idx, trigger) {
      lastTrigger = trigger || null;
      renderSlide(idx);
      modal.hidden = false;
      if (closeBtn) closeBtn.focus();
    }

    function closeModal() {
      modal.hidden = true;
      if (lastTrigger && typeof lastTrigger.focus === 'function') {
        lastTrigger.focus();
      }
    }

    items.forEach(function (btn, idx) {
      btn.addEventListener('click', function () {
        openModal(idx, btn);
      });
    });

    if (closeBtn) closeBtn.addEventListener('click', closeModal);
    if (prevBtn) prevBtn.addEventListener('click', function () { renderSlide(currentIndex - 1); });
    if (nextBtn) nextBtn.addEventListener('click', function () { renderSlide(currentIndex + 1); });

    modal.addEventListener('click', function (e) {
      if (e.target === modal) closeModal();
    });

    document.addEventListener('keydown', function (e) {
      if (modal.hidden) return;
      if (e.key === 'Escape') closeModal();
      if (e.key === 'ArrowLeft') renderSlide(currentIndex - 1);
      if (e.key === 'ArrowRight') renderSlide(currentIndex + 1);
    });
  }

  /* --------------------------------------------------------------------------
     RSVP & Dynamic Ucapan Guestbook
     -------------------------------------------------------------------------- */
  function loadSavedRsvp() {
    try {
      var raw = localStorage.getItem(WEDDING_CONFIG.storageKey);
      if (!raw) return [];
      var parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch (e) {
      return [];
    }
  }

  function saveRsvp(entries) {
    try {
      if (entries.length === 0) {
        localStorage.removeItem(WEDDING_CONFIG.storageKey);
      } else {
        localStorage.setItem(WEDDING_CONFIG.storageKey, JSON.stringify(entries.slice(0, 50)));
      }
    } catch (e) {
      // Ignore storage restrictions
    }
  }

  function initWishesForm() {
    var rsvpForm = document.getElementById('rsvp-form');
    var wishesList = document.getElementById('wishes-list');
    var countHadir = document.getElementById('count-hadir');
    var countTidak = document.getElementById('count-tidak');

    if (!rsvpForm) return;

    var saved = loadSavedRsvp();

    function updateCounters() {
      var hadirCount = WEDDING_CONFIG.baseHadir;
      var tidakCount = WEDDING_CONFIG.baseTidak;
      for (var i = 0; i < saved.length; i++) {
        if (!saved[i]) continue;
        if (saved[i].status === 'hadir') hadirCount += 1;
        else if (saved[i].status === 'tidak') tidakCount += 1;
      }
      if (countHadir) countHadir.textContent = String(hadirCount);
      if (countTidak) countTidak.textContent = String(tidakCount);
    }

    function createWishElement(entry, isNew) {
      var item = document.createElement('div');
      item.className = isNew ? 'wish-item wish-item--new' : 'wish-item';

      var header = document.createElement('div');
      header.className = 'wish-item__head';

      var author = document.createElement('span');
      author.className = 'wish-item__author';
      author.textContent = entry.name;

      var meta = document.createElement('div');
      meta.className = 'wish-item__meta';

      var badge = document.createElement('span');
      var isHadir = entry.status === 'hadir';
      badge.className = isHadir
        ? 'wish-badge wish-badge--hadir'
        : 'wish-badge wish-badge--tidak';
      badge.textContent = isHadir ? 'Hadir' : 'Tidak Hadir';

      var deleteBtn = document.createElement('button');
      deleteBtn.type = 'button';
      deleteBtn.className = 'wish-delete';
      deleteBtn.setAttribute('aria-label', 'Hapus ucapan dari ' + entry.name);
      deleteBtn.title = 'Hapus ucapan';
      deleteBtn.innerHTML = '<svg class="icon icon--sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>';

      deleteBtn.addEventListener('click', function () {
        var idx = saved.indexOf(entry);
        if (idx !== -1) {
          saved.splice(idx, 1);
          saveRsvp(saved);
        }
        if (item.parentNode) item.parentNode.removeChild(item);
        updateCounters();
        if (wishesList && wishesList.children.length === 0) {
          setHidden(wishesList, true);
        }
        showToast('Ucapan dihapus');
      });

      meta.appendChild(badge);
      meta.appendChild(deleteBtn);

      header.appendChild(author);
      header.appendChild(meta);

      var body = document.createElement('p');
      body.className = 'font-sepia';
      body.style.fontSize = '12.5px';
      body.textContent = entry.message;

      item.appendChild(header);
      item.appendChild(body);
      return item;
    }

    var renderedCount = 0;
    for (var i = saved.length - 1; i >= 0; i--) {
      var item = saved[i];
      if (!item || !item.name || !item.message) continue;
      if (wishesList) {
        wishesList.insertBefore(createWishElement(item, false), wishesList.firstChild);
        renderedCount += 1;
      }
    }

    if (wishesList) {
      setHidden(wishesList, renderedCount === 0);
    }
    updateCounters();

    rsvpForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var nameInput = document.getElementById('rsvp-name');
      var msgInput = document.getElementById('rsvp-message');
      var statusSelect = document.getElementById('rsvp-status');

      var name = nameInput ? nameInput.value.trim() : '';
      var message = msgInput ? msgInput.value.trim() : '';
      var status = statusSelect ? statusSelect.value : 'hadir';

      if (!name || !message) {
        showToast('Mohon isi nama dan ucapan Anda');
        return;
      }

      var entry = { name: name, message: message, status: status };
      saved.unshift(entry);
      saveRsvp(saved);

      if (wishesList) {
        setHidden(wishesList, false);
        wishesList.insertBefore(createWishElement(entry, true), wishesList.firstChild);
      }

      updateCounters();
      rsvpForm.reset();
      showToast('Terima kasih! Ucapan & doa Anda telah terkirim');
    });
  }

  /* --------------------------------------------------------------------------
     Scroll Reveal & Floating Navigation Tracking
     -------------------------------------------------------------------------- */
  var observersInitialized = false;

  function initScrollObservers() {
    if (observersInitialized) return;
    observersInitialized = true;

    var revealEls = document.querySelectorAll('.reveal, .reveal-scale');
    if ('IntersectionObserver' in window) {
      var revealObs = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-revealed');
            revealObs.unobserve(entry.target);
          }
        });
      }, { rootMargin: '0px 0px 90px 0px', threshold: 0.01 });

      revealEls.forEach(function (el) {
        revealObs.observe(el);
      });
    } else {
      revealEls.forEach(function (el) {
        el.classList.add('is-revealed');
      });
    }

    var dockLinks = Array.prototype.slice.call(document.querySelectorAll('.dock-item'));
    var navSections = ['hero', 'mempelai', 'acara', 'galeri', 'amplop', 'rsvp']
      .map(function (id) { return document.getElementById(id); })
      .filter(Boolean);

    if ('IntersectionObserver' in window && dockLinks.length && navSections.length) {
      var navObs = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            var activeKey = entry.target.id === 'amplop' ? 'galeri' : entry.target.id;
            dockLinks.forEach(function (link) {
              link.classList.toggle('is-active', link.getAttribute('data-nav') === activeKey);
            });
          }
        });
      }, { rootMargin: '-32% 0px -48% 0px', threshold: 0.04 });

      navSections.forEach(function (sec) {
        navObs.observe(sec);
      });
    }
  }

  /* --------------------------------------------------------------------------
     Initialize Application
     -------------------------------------------------------------------------- */
  initGuestName();
  initAudioToggle();
  initCountdown();
  initCalendarDownload();
  initCopyButtons();
  initLightbox();
  initWishesForm();
  initCoverDoors();
})();
