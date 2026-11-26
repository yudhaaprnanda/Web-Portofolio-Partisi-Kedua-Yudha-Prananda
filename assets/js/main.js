/**
 * YUDHA PRANANDA — PERSONAL PORTFOLIO
 * Main Interactive Script
 */

document.addEventListener('DOMContentLoaded', () => {
  // 1. Initialize Lucide Icons if loaded
  if (window.lucide) {
    window.lucide.createIcons();
  }

  // 2. Elements Cache
  const navbar = document.getElementById('navbar');
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const mobileMenuCloseBtn = document.getElementById('mobileMenuCloseBtn');
  const mobileMenu = document.getElementById('mobileMenu');
  const mobileOverlay = document.getElementById('mobileOverlay');
  const navLinks = document.querySelectorAll('.nav-link, .mobile-nav-link');
  const backToTopBtn = document.getElementById('backToTop');
  const sections = document.querySelectorAll('section[id]');

  // 3. Navbar scroll state
  const handleScrollNavbar = () => {
    if (window.scrollY > 30) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }

    // Back to top button visibility
    if (window.scrollY > 400) {
      backToTopBtn.classList.add('show');
    } else {
      backToTopBtn.classList.remove('show');
    }
  };

  window.addEventListener('scroll', handleScrollNavbar, { passive: true });
  handleScrollNavbar(); // initial check

  // 4. Back to Top Click
  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  }

  // 5. Mobile Menu Toggle
  const openMobileMenu = () => {
    mobileMenu.classList.remove('translate-x-full');
    mobileOverlay.classList.remove('hidden');
    setTimeout(() => {
      mobileOverlay.classList.add('opacity-100');
    }, 10);
    document.body.style.overflow = 'hidden';
    mobileMenuCloseBtn.focus();
  };

  const closeMobileMenu = () => {
    mobileMenu.classList.add('translate-x-full');
    mobileOverlay.classList.remove('opacity-100');
    setTimeout(() => {
      mobileOverlay.classList.add('hidden');
    }, 300);
    document.body.style.overflow = '';
  };

  if (mobileMenuBtn) {
    mobileMenuBtn.addEventListener('click', openMobileMenu);
  }

  if (mobileMenuCloseBtn) {
    mobileMenuCloseBtn.addEventListener('click', closeMobileMenu);
  }

  if (mobileOverlay) {
    mobileOverlay.addEventListener('click', closeMobileMenu);
  }

  // Close mobile menu on ESC
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (!mobileMenu.classList.contains('translate-x-full')) {
        closeMobileMenu();
      }
      closePortfolioModal();
    }
  });

  // 6. Smooth Scroll & Active Nav Link Highlight
  navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      const targetId = link.getAttribute('href');
      if (targetId && targetId.startsWith('#')) {
        e.preventDefault();
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
          const navHeight = navbar.offsetHeight || 72;
          const targetPosition = targetElement.getBoundingClientRect().top + window.pageYOffset - navHeight;
          window.scrollTo({
            top: targetPosition,
            behavior: 'smooth'
          });
        }
        if (!mobileMenu.classList.contains('translate-x-full')) {
          closeMobileMenu();
        }
      }
    });
  });

  // Highlight active section on scroll
  const observerOptions = {
    root: null,
    rootMargin: '-20% 0px -70% 0px',
    threshold: 0
  };

  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        navLinks.forEach(link => {
          if (link.getAttribute('href') === `#${id}`) {
            link.classList.add('active');
          } else {
            link.classList.remove('active');
          }
        });
      }
    });
  }, observerOptions);

  sections.forEach(section => sectionObserver.observe(section));

  // 7. Scroll Reveal Animation via IntersectionObserver
  const revealElements = document.querySelectorAll('.reveal-on-scroll');
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, {
    root: null,
    threshold: 0.12,
    rootMargin: '0px 0px -40px 0px'
  });

  revealElements.forEach(el => revealObserver.observe(el));

  // 8. Portfolio Modal / Lightbox
  const modalBackdrop = document.getElementById('portfolioModal');
  const modalImage = document.getElementById('modalImage');
  const modalTitle = document.getElementById('modalTitle');
  const modalCategory = document.getElementById('modalCategory');
  const modalDescription = document.getElementById('modalDescription');
  const modalCloseBtn = document.getElementById('modalCloseBtn');

  window.openPortfolioModal = function(src, title, category, description) {
    if (!modalBackdrop) return;
    modalImage.src = src;
    modalImage.alt = title;
    modalTitle.textContent = title;
    modalCategory.textContent = category;
    modalDescription.textContent = description;
    
    modalBackdrop.classList.add('is-open');
    document.body.style.overflow = 'hidden';
    if (modalCloseBtn) modalCloseBtn.focus();
  };

  window.closePortfolioModal = function() {
    if (!modalBackdrop) return;
    modalBackdrop.classList.remove('is-open');
    document.body.style.overflow = '';
  };

  if (modalCloseBtn) {
    modalCloseBtn.addEventListener('click', closePortfolioModal);
  }

  if (modalBackdrop) {
    modalBackdrop.addEventListener('click', (e) => {
      if (e.target === modalBackdrop) {
        closePortfolioModal();
      }
    });
  }

  // 9. Copy Email Toast Notification
  window.copyEmailToClipboard = function(email) {
    navigator.clipboard.writeText(email).then(() => {
      showToast('Alamat email berhasil disalin ke clipboard!');
    }).catch(() => {
      window.location.href = `mailto:${email}`;
    });
  };

  function showToast(message) {
    let toast = document.getElementById('toastNotification');
    if (!toast) {
      toast = document.createElement('div');
      toast.id = 'toastNotification';
      toast.className = 'fixed bottom-8 left-1/2 -translate-x-1/2 bg-[#344B68] text-white px-5 py-3 rounded-full text-sm font-medium shadow-xl z-50 transition-all duration-300 opacity-0 translate-y-4 pointer-events-none flex items-center gap-2';
      document.body.appendChild(toast);
    }
    toast.innerHTML = `
      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#A5C8E8" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
      <span>${message}</span>
    `;
    toast.classList.remove('opacity-0', 'translate-y-4', 'pointer-events-none');
    toast.classList.add('opacity-100', 'translate-y-0');

    setTimeout(() => {
      toast.classList.remove('opacity-100', 'translate-y-0');
      toast.classList.add('opacity-0', 'translate-y-4', 'pointer-events-none');
    }, 3200);
  }
});


  // 10. Partition Tab Switching (Partisi 1 & Partisi 2)
  window.switchPartition = function(partNum) {
    const tab1 = document.getElementById('tabPartition1');
    const tab2 = document.getElementById('tabPartition2');
    const content1 = document.getElementById('partitionContent1');
    const content2 = document.getElementById('partitionContent2');

    if (!tab1 || !tab2 || !content1 || !content2) return;

    if (partNum === 1) {
      tab1.classList.add('active');
      tab2.classList.remove('active');
      content1.classList.remove('hidden');
      content2.classList.add('hidden');
    } else {
      tab2.classList.add('active');
      tab1.classList.remove('active');
      content2.classList.remove('hidden');
      content1.classList.add('hidden');
    }

    if (window.lucide) {
      window.lucide.createIcons();
    }
  };

  // 11. Toggle Dossier Module Drawer
  window.toggleDossierDrawer = function(id) {
    const drawer = document.getElementById('dossier-drawer-' + id);
    const icon = document.getElementById('dossier-icon-' + id);
    if (drawer) {
      drawer.classList.toggle('is-open');
      if (icon) {
        icon.style.transform = drawer.classList.contains('is-open') ? 'rotate(180deg)' : 'rotate(0deg)';
      }
    }
  };

  // 12. Mouse Parallax for Ambient Floating Blue Orbs
  document.addEventListener('mousemove', (e) => {
    const mouseX = (e.clientX / window.innerWidth) - 0.5;
    const mouseY = (e.clientY / window.innerHeight) - 0.5;
    
    document.querySelectorAll('.ambient-orb-interactive').forEach((orb, i) => {
      const speed = (i + 1) * 18;
      orb.style.transform = `translate(${mouseX * speed}px, ${mouseY * speed}px)`;
    });
  });


  // 13. Floating Background Music Player (Full Song Track)
  const bgMusic = document.getElementById('bgMusic');
  const musicWidget = document.getElementById('musicPlayerWidget');
  const btnMusicToggle = document.getElementById('btnMusicToggle');
  const btnMusicDisc = document.getElementById('btnMusicDisc');
  const btnMusicMute = document.getElementById('btnMusicMute');
  const musicToggleIcon = document.getElementById('musicToggleIcon');
  const musicMuteIcon = document.getElementById('musicMuteIcon');
  const musicCurrentTime = document.getElementById('musicCurrentTime');
  const musicTotalDuration = document.getElementById('musicTotalDuration');
  const musicProgressFill = document.getElementById('musicProgressFill');
  const musicProgressWrapper = document.getElementById('musicProgressWrapper');
  const musicHintTooltip = document.getElementById('musicHintTooltip');

  function formatTime(seconds) {
    if (isNaN(seconds) || seconds < 0) return '00:00';
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return (mins < 10 ? '0' : '') + mins + ':' + (secs < 10 ? '0' : '') + secs;
  }

  function updatePlayState(isPlaying) {
    if (!musicWidget) return;
    if (isPlaying) {
      musicWidget.classList.add('is-playing');
      if (musicToggleIcon) {
        musicToggleIcon.setAttribute('data-lucide', 'pause');
      }
      if (musicHintTooltip) {
        musicHintTooltip.style.opacity = '0';
        setTimeout(() => musicHintTooltip.remove(), 400);
      }
    } else {
      musicWidget.classList.remove('is-playing');
      if (musicToggleIcon) {
        musicToggleIcon.setAttribute('data-lucide', 'play');
      }
    }
    if (window.lucide) {
      window.lucide.createIcons();
    }
  }

  function toggleMusic() {
    if (!bgMusic) return;
    if (bgMusic.paused) {
      bgMusic.play().then(() => {
        updatePlayState(true);
      }).catch(err => {
        console.log('Playback error:', err);
      });
    } else {
      bgMusic.pause();
      updatePlayState(false);
    }
  }

  if (btnMusicToggle) btnMusicToggle.addEventListener('click', toggleMusic);
  if (btnMusicDisc) btnMusicDisc.addEventListener('click', toggleMusic);

  if (bgMusic) {
    // When metadata loaded, update total duration (approx 04:45)
    bgMusic.addEventListener('loadedmetadata', () => {
      if (musicTotalDuration && bgMusic.duration) {
        musicTotalDuration.textContent = formatTime(bgMusic.duration);
      }
    });

    // Time update listener
    bgMusic.addEventListener('timeupdate', () => {
      if (musicCurrentTime) {
        musicCurrentTime.textContent = formatTime(bgMusic.currentTime);
      }
      if (musicTotalDuration && (!bgMusic.duration || isNaN(bgMusic.duration))) {
        musicTotalDuration.textContent = '04:45';
      } else if (musicTotalDuration && bgMusic.duration) {
        musicTotalDuration.textContent = formatTime(bgMusic.duration);
      }
      if (musicProgressFill && bgMusic.duration) {
        const percent = (bgMusic.currentTime / bgMusic.duration) * 100;
        musicProgressFill.style.width = percent + '%';
      }
    });

    // Loop full song when ended - plays full until the end!
    bgMusic.addEventListener('ended', () => {
      bgMusic.currentTime = 0;
      bgMusic.play();
      updatePlayState(true);
    });

    // Seekable progress bar (click to jump to any part of the song)
    if (musicProgressWrapper) {
      musicProgressWrapper.addEventListener('click', (e) => {
        const rect = musicProgressWrapper.getBoundingClientRect();
        const clickX = e.clientX - rect.left;
        const width = rect.width;
        if (bgMusic.duration) {
          const seekTo = (clickX / width) * bgMusic.duration;
          bgMusic.currentTime = seekTo;
          if (bgMusic.paused) {
            bgMusic.play();
            updatePlayState(true);
          }
        }
      });
    }

    // Mute / Unmute
    if (btnMusicMute) {
      btnMusicMute.addEventListener('click', () => {
        bgMusic.muted = !bgMusic.muted;
        if (musicMuteIcon) {
          musicMuteIcon.setAttribute('data-lucide', bgMusic.muted ? 'volume-x' : 'volume-2');
          if (window.lucide) window.lucide.createIcons();
        }
      });
    }

    // Autoplay attempt on first user interaction with page
    const tryAutoplay = () => {
      if (bgMusic.paused) {
        bgMusic.play().then(() => {
          updatePlayState(true);
        }).catch(() => {
          // Wait for user click on widget
        });
      }
      document.removeEventListener('click', tryAutoplay);
    };
    document.addEventListener('click', tryAutoplay, { once: true });
  }
