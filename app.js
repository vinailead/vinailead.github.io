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
})();
