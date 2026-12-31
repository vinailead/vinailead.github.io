(() => {
  'use strict';

  const DEFAULT_RESUME_URL = './assets/VinothN_Resume.pdf';
  const DEFAULT_RESUME_NAME = 'VinothN_Resume.pdf';
  const MAX_PDF_BYTES = 10 * 1024 * 1024; // 10 MiB

  // Update footer year safely using textContent
  const yearEl = document.getElementById('current-year');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  // Fallback for browsers without Invoker Commands (`command`/`commandfor`)
  const dialog = document.getElementById('resume-dialog');
  if (dialog && !('commandForElement' in HTMLButtonElement.prototype)) {
    const openers = document.querySelectorAll('[command="show-modal"][commandfor="resume-dialog"]');
    for (const btn of openers) {
      btn.addEventListener('click', () => dialog.showModal());
    }
    const closers = document.querySelectorAll('[command="close"][commandfor="resume-dialog"]');
    for (const btn of closers) {
      btn.addEventListener('click', () => dialog.close());
    }
  }

  // Fallback light-dismiss for browsers without `closedby` (e.g., Safari)
  if (dialog && !('closedBy' in HTMLDialogElement.prototype)) {
    const isOutside = (event, target) => {
      const rect = target.getBoundingClientRect();
      return (
        event.clientX < rect.left ||
        event.clientX > rect.right ||
        event.clientY < rect.top ||
        event.clientY > rect.bottom
      );
    };

    let pressedOutside = false;
    dialog.addEventListener('pointerdown', (event) => {
      pressedOutside = isOutside(event, dialog);
    });
    dialog.addEventListener('pointerup', (event) => {
      if (pressedOutside && isOutside(event, dialog)) {
        dialog.close();
      }
      pressedOutside = false;
    });
  }

  // Resume Upload & Download (strict client-side validation, zero server upload)
  const uploadInput = document.getElementById('resume-upload-input');
  const resetBtn = document.getElementById('resume-reset-btn');
  const resumeObject = document.getElementById('resume-object');
  const downloadLink = document.getElementById('resume-download-link');
  const fallbackDownload = document.getElementById('resume-fallback-download');
  const filenameLabel = document.getElementById('resume-filename');
  const statusEl = document.getElementById('resume-status');

  let activeObjectUrl = null;

  const revokeActiveUrl = () => {
    if (activeObjectUrl) {
      URL.revokeObjectURL(activeObjectUrl);
      activeObjectUrl = null;
    }
  };

  const setStatus = (message, isError = false) => {
    if (!statusEl) return;
    statusEl.textContent = message;
    statusEl.classList.toggle('is-error', isError);
    statusEl.hidden = !message;
  };

  const sanitizeFilename = (name) => {
    const base = String(name || 'resume.pdf').replace(/[/\\:*?"<>|\u0000-\u001F]/g, '_').trim();
    return base.toLowerCase().endsWith('.pdf') ? base : `${base}.pdf`;
  };

  const applyResumeSource = (url, label, downloadName, isCustom) => {
    if (resumeObject) {
      resumeObject.setAttribute('data', url);
    }
    if (downloadLink) {
      downloadLink.setAttribute('href', url);
      downloadLink.setAttribute('download', downloadName);
    }
    if (fallbackDownload) {
      fallbackDownload.setAttribute('href', url);
      fallbackDownload.setAttribute('download', downloadName);
    }
    if (filenameLabel) {
      filenameLabel.textContent = label;
    }
    if (resetBtn) {
      resetBtn.hidden = !isCustom;
    }
  };

  const hasPdfMagicBytes = async (file) => {
    const header = new Uint8Array(await file.slice(0, 5).arrayBuffer());
    // %PDF- in ASCII: 0x25, 0x50, 0x44, 0x46, 0x2D
    return (
      header.length === 5 &&
      header[0] === 0x25 &&
      header[1] === 0x50 &&
      header[2] === 0x44 &&
      header[3] === 0x46 &&
      header[4] === 0x2d
    );
  };

  if (uploadInput) {
    uploadInput.addEventListener('change', async () => {
      const file = uploadInput.files?.[0];
      if (!file) return;

      const lowerName = file.name.toLowerCase();
      if (file.type !== 'application/pdf' || !lowerName.endsWith('.pdf')) {
        setStatus('Only valid .pdf files are accepted.', true);
        uploadInput.value = '';
        return;
      }

      if (file.size === 0 || file.size > MAX_PDF_BYTES) {
        setStatus('File must be between 1 byte and 10 MB.', true);
        uploadInput.value = '';
        return;
      }

      const validPdf = await hasPdfMagicBytes(file);
      if (!validPdf) {
        setStatus('File rejected: missing valid %PDF- signature header.', true);
        uploadInput.value = '';
        return;
      }

      revokeActiveUrl();
      activeObjectUrl = URL.createObjectURL(file);
      const safeName = sanitizeFilename(file.name);
      applyResumeSource(activeObjectUrl, `Previewing local file: ${safeName}`, safeName, true);
      setStatus(`Loaded ${safeName} locally for preview and download (session only).`, false);
    });
  }

  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      revokeActiveUrl();
      if (uploadInput) uploadInput.value = '';
      applyResumeSource(
        DEFAULT_RESUME_URL,
        `Viewing default copy: ${DEFAULT_RESUME_NAME}`,
        DEFAULT_RESUME_NAME,
        false
      );
      setStatus('Restored default resume.', false);
    });
  }

  // Copy email button with accessible live feedback
  const copyBtn = document.getElementById('copy-email-btn');
  const copyLabel = document.getElementById('copy-email-label');
  const copyIcon = document.getElementById('copy-email-icon');
  const copyStatus = document.getElementById('copy-status');

  if (copyBtn) {
    copyBtn.addEventListener('click', async () => {
      const email = copyBtn.getAttribute('data-email') || '';
      if (!email) return;

      try {
        await navigator.clipboard.writeText(email);
        if (copyLabel) copyLabel.textContent = 'Copied';
        if (copyIcon) copyIcon.textContent = 'check';
        if (copyStatus) copyStatus.textContent = `Copied ${email} to clipboard.`;
        window.setTimeout(() => {
          if (copyLabel) copyLabel.textContent = 'Copy email';
          if (copyIcon) copyIcon.textContent = 'content_copy';
        }, 2200);
      } catch {
        if (copyStatus) copyStatus.textContent = `Please copy manually: ${email}`;
      }
    });
  }

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Option 4: 2px editorial scroll progress bar
  const progressBar = document.getElementById('scroll-progress');
  if (progressBar) {
    let ticking = false;
    const renderProgress = () => {
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const ratio = Math.min(1, Math.max(0, window.scrollY / maxScroll));
      progressBar.style.transform = `scaleX(${ratio})`;
      ticking = false;
    };
    window.addEventListener('scroll', () => {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(renderProgress);
      }
    }, { passive: true });
    renderProgress();
  }

  // Option 4: Subtle scroll-triggered editorial reveal
  if (!prefersReducedMotion && 'IntersectionObserver' in window) {
    const targets = document.querySelectorAll('.section-header, .pillar-card, .project-card, .skill-card, .approach-shell');
    const observer = new IntersectionObserver((entries, obs) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        }
      }
    }, { threshold: 0.12, rootMargin: '0px 0px -24px 0px' });

    for (const el of targets) {
      el.classList.add('reveal-ready');
      observer.observe(el);
    }
  }

  // Option 1: Problem-First -> Model-Last accessible stepper
  const approachTabs = Array.from(document.querySelectorAll('.approach-tab'));
  const approachPanels = Array.from(document.querySelectorAll('.approach-panel'));
  const approachIndicator = document.getElementById('approach-indicator');
  const approachToggle = document.getElementById('approach-toggle');
  const approachStatus = document.getElementById('approach-status');

  if (approachTabs.length > 0 && approachPanels.length === approachTabs.length) {
    let currentStep = 0;
    let autoPlay = !prefersReducedMotion;
    let timer = null;

    const activateStep = (idx, focusTab = false) => {
      currentStep = (idx + approachTabs.length) % approachTabs.length;
      approachTabs.forEach((tab, i) => {
        const selected = i === currentStep;
        tab.setAttribute('aria-selected', String(selected));
        tab.setAttribute('tabindex', selected ? '0' : '-1');
        if (selected && focusTab) tab.focus();
      });
      approachPanels.forEach((panel, i) => {
        panel.hidden = i !== currentStep;
      });
      if (approachIndicator) {
        approachIndicator.style.transform = `translateX(${currentStep * 100}%)`;
      }
    };

    const stopAuto = () => {
      if (timer) {
        window.clearInterval(timer);
        timer = null;
      }
    };

    const startAuto = () => {
      stopAuto();
      if (!autoPlay) return;
      timer = window.setInterval(() => activateStep(currentStep + 1), 4200);
    };

    const syncToggleUi = () => {
      if (approachToggle) approachToggle.textContent = autoPlay ? 'Pause' : 'Resume';
      if (approachStatus) {
        approachStatus.textContent = autoPlay
          ? 'Select a gate to inspect \u00b7 auto-advances gently when idle'
          : 'Auto-advance paused';
      }
    };

    approachTabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        autoPlay = false;
        stopAuto();
        syncToggleUi();
        activateStep(Number(tab.dataset.step));
      });
      tab.addEventListener('keydown', (event) => {
        if (event.key === 'ArrowRight') {
          event.preventDefault();
          autoPlay = false;
          stopAuto();
          syncToggleUi();
          activateStep(currentStep + 1, true);
        } else if (event.key === 'ArrowLeft') {
          event.preventDefault();
          autoPlay = false;
          stopAuto();
          syncToggleUi();
          activateStep(currentStep - 1, true);
        }
      });
    });

    if (approachToggle) {
      approachToggle.addEventListener('click', () => {
        autoPlay = !autoPlay;
        syncToggleUi();
        if (autoPlay) startAuto();
        else stopAuto();
      });
    }

    syncToggleUi();
    startAuto();
  }

  // Option 3: Live Decision Trace Card (plays once on view + replay button)
  const traceCard = document.getElementById('mcp-trace');
  const traceLines = Array.from(document.querySelectorAll('#mcp-trace .trace-line'));
  const traceReplayBtn = document.getElementById('trace-replay-btn');

  if (traceCard && traceLines.length > 0) {
    let traceTimers = [];

    const playTrace = () => {
      for (const id of traceTimers) window.clearTimeout(id);
      traceTimers = [];

      if (prefersReducedMotion) {
        for (const line of traceLines) line.classList.add('is-visible');
        return;
      }

      for (const line of traceLines) line.classList.remove('is-visible');
      traceLines.forEach((line, i) => {
        traceTimers.push(window.setTimeout(() => {
          line.classList.add('is-visible');
        }, 120 + i * 340));
      });
    };

    if (traceReplayBtn) {
      traceReplayBtn.addEventListener('click', playTrace);
    }

    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
      for (const line of traceLines) line.classList.add('is-visible');
    } else {
      const traceObserver = new IntersectionObserver((entries, obs) => {
        if (entries.some((e) => e.isIntersecting)) {
          playTrace();
          obs.disconnect();
        }
      }, { threshold: 0.25 });
      traceObserver.observe(traceCard);
    }
  }

  // Option 01: Model Router Switchboard (3 open-weight passes -> 1 frontier escalation)
  const routerCard = document.getElementById('model-router');
  const routerDot = document.getElementById('router-dot');
  const openRail = document.getElementById('rail-open');
  const frontierRail = document.getElementById('rail-frontier');
  const routerStatus = document.getElementById('router-status');
  const countOpenEl = document.getElementById('count-open');
  const countFrontierEl = document.getElementById('count-frontier');

  if (routerCard && routerDot && openRail && frontierRail && routerStatus && countOpenEl && countFrontierEl) {
    let stepIdx = 0;
    let openCount = 0;
    let frontierCount = 0;
    let routerStarted = false;

    const runRouterTrip = () => {
      const isFrontier = (stepIdx % 4 === 3);
      stepIdx += 1;
      const path = isFrontier ? frontierRail : openRail;
      const len = path.getTotalLength();

      openRail.setAttribute('stroke', isFrontier ? '#3f3f46' : '#d4d4d8');
      frontierRail.setAttribute('stroke', isFrontier ? '#ffffff' : '#3f3f46');
      routerStatus.textContent = isFrontier ? 'ESCALATED · FRONTIER' : 'OPEN-WEIGHT · $0.00';

      if (prefersReducedMotion) {
        routerDot.setAttribute('cx', '516');
        routerDot.setAttribute('cy', isFrontier ? '80' : '24');
        countOpenEl.textContent = '3';
        countFrontierEl.textContent = '1';
        return;
      }

      const start = performance.now();
      const duration = 1400;
      const frame = (now) => {
        const t = Math.min(1, (now - start) / duration);
        const eased = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
        const pt = path.getPointAtLength(eased * len);
        routerDot.setAttribute('cx', pt.x.toFixed(1));
        routerDot.setAttribute('cy', pt.y.toFixed(1));
        if (t < 1) {
          window.requestAnimationFrame(frame);
        } else {
          if (isFrontier) {
            frontierCount += 1;
            countFrontierEl.textContent = String(frontierCount);
          } else {
            openCount += 1;
            countOpenEl.textContent = String(openCount);
          }
          window.setTimeout(runRouterTrip, 750);
        }
      };
      window.requestAnimationFrame(frame);
    };

    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
      runRouterTrip();
    } else {
      const routerObserver = new IntersectionObserver((entries, obs) => {
        if (!routerStarted && entries.some((e) => e.isIntersecting)) {
          routerStarted = true;
          runRouterTrip();
          obs.disconnect();
        }
      }, { threshold: 0.2 });
      routerObserver.observe(routerCard);
    }
  }
})();
