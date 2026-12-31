(() => {
  'use strict';

  // Static edition snapshot derived from vinailead/shanti-news (src/services/pipeline.ts).
  // Zero network calls, zero LLM calls, zero API keys.
  const STORIES = [
    {
      id: 'isro-chandrayaan-4',
      desk: 'Science',
      publisher: 'ISRO Official Updates',
      tier: 1,
      significance: 9.6,
      readingTime: 3,
      ageLabel: '1.5h ago',
      constructive: true,
      category: 'clean',
      reasons: ['Space science breakthrough', 'Constructive research milestone'],
      originalHeadline: "ISRO's Chandrayaan-4 Lunar Sample Mission Gets Cabinet Approval With ₹2,104 Cr Outlay",
      headline: 'Union Cabinet approves Chandrayaan-4 lunar sample return mission with ₹2,104 crore budget',
      summary: "The Union Cabinet has sanctioned ISRO's Chandrayaan-4 mission to collect and return lunar surface samples to Earth. The four-stage spacecraft architecture will showcase autonomous docking in lunar orbit and atmospheric re-entry.",
      url: 'https://www.isro.gov.in/press-releases/chandrayaan-4-approval',
      alsoCoveredBy: ['The Hindu', 'Business Standard', 'PTI News', 'Livemint'],
    },
    {
      id: 'dholera-fab',
      desk: 'Technology',
      publisher: 'Business Standard',
      tier: 1,
      significance: 9.5,
      readingTime: 3,
      ageLabel: '2h ago',
      constructive: true,
      category: 'clean',
      reasons: ['Critical hardware manufacturing', 'National industrial strategy'],
      originalHeadline: 'India Semiconductor Mission: Groundbreaking Completed for Commercial 28nm Wafer Fab in Dholera',
      headline: "Tata and Powerchip break ground on India's first semiconductor fab in Dholera",
      summary: "Civil construction has begun on the ₹91,000 crore semiconductor fabrication hub in Gujarat's Dholera Special Investment Region. The facility targets first test wafer outputs for automotive, computing, and power chips.",
      url: 'https://www.business-standard.com/technology/news/dholera-semiconductor-fab-groundbreaking',
      alsoCoveredBy: ['Livemint', 'Economic Times', 'Reuters India'],
    },
    {
      id: 'nimhans-mindfulness',
      desk: 'Mental Health',
      publisher: 'The Hindu',
      tier: 1,
      significance: 9.4,
      readingTime: 3,
      ageLabel: '2.2h ago',
      constructive: true,
      category: 'clean',
      reasons: ['Psychological resilience research', 'Constructive student well-being'],
      originalHeadline: 'NIMHANS Validates Mindfulness-Based Cognitive Resilience Program Across 500 Undergraduate Colleges',
      headline: 'NIMHANS study validates structured mindfulness training for reducing academic anxiety',
      summary: 'A multi-state clinical trial by the National Institute of Mental Health and Neurosciences recorded a 38% decrease in chronic cortisol stress markers among participating students following an eight-week guided cognitive habit protocol.',
      url: 'https://www.thehindu.com/sci-tech/health/nimhans-mindfulness-college-study',
      alsoCoveredBy: ['The Indian Express', 'PTI News', 'Deccan Herald'],
    },
    {
      id: 'q3-gdp',
      desk: 'Business',
      publisher: 'Livemint',
      tier: 1,
      significance: 9.4,
      readingTime: 3,
      ageLabel: '2.5h ago',
      constructive: true,
      category: 'clean',
      reasons: ['Verified economic indicators', 'Neutral data release'],
      originalHeadline: "India's Q3 GDP Expands at 7.8% Driven by Manufacturing and Services Momentum, RBI Notes",
      headline: 'India records 7.8% quarterly GDP expansion led by manufacturing output and capital investments',
      summary: 'Official government data confirms GDP growth reached 7.8% in the latest quarter, beating consensus estimates. Robust domestic consumption and high capital expenditure in manufacturing drove the broad-based expansion.',
      url: 'https://www.livemint.com/economy/gdp-growth-india-rbi-report',
      alsoCoveredBy: ['Economic Times', 'Business Standard', 'The Hindu'],
    },
    {
      id: 'gukesh-candidates',
      desk: 'Sports',
      publisher: 'Hindustan Times',
      tier: 2,
      significance: 9.3,
      readingTime: 3,
      ageLabel: '3.5h ago',
      constructive: true,
      category: 'clean',
      reasons: ['National sporting milestone', 'Youth achievement'],
      originalHeadline: '18-Year-Old Chess Prodigy D Gukesh Clinches World Championship Challenger Slot in Dramatic Finale',
      headline: 'Indian grandmaster D Gukesh secures World Chess Championship challenger spot',
      summary: 'Grandmaster D Gukesh triumphed at the Candidates Tournament in Toronto, becoming the youngest challenger in undisputed chess history. The Chennai native will contend for the global world crown.',
      url: 'https://www.hindustantimes.com/sports/chess/gukesh-candidates-tournament-victory',
      alsoCoveredBy: ['The Indian Express', 'PTI News', 'Sportstar'],
    },
    {
      id: 'sc-ecourts',
      desk: 'National',
      publisher: 'The Hindu',
      tier: 1,
      significance: 8.8,
      readingTime: 3,
      ageLabel: '4h ago',
      constructive: true,
      category: 'clean',
      reasons: ['Judicial governance policy', 'Public legal reform'],
      originalHeadline: 'Supreme Court Directs Nationwide Implementation of Digital Court Records System Across High Courts',
      headline: 'Supreme Court orders paperless digitisation and electronic filing across all state high courts',
      summary: 'The Supreme Court issued directives mandating uniform electronic case filing and digital archiving across state high courts. The initiative aims to eliminate paper delays in pending civil and appellate litigation.',
      url: 'https://www.thehindu.com/news/national/sc-e-courts-digitisation-order',
      alsoCoveredBy: ['The Indian Express', 'Hindustan Times', 'PTI News'],
    },
    {
      id: 'nexcar19',
      desk: 'Health',
      publisher: 'The Hindu',
      tier: 1,
      significance: 9.2,
      readingTime: 3,
      ageLabel: '7h ago',
      constructive: true,
      category: 'clean',
      reasons: ['Cancer therapy breakthrough', 'Affordable biotechnology milestone'],
      originalHeadline: 'Indigenous CAR-T Cell Therapy NexCAR19 Achieves 70% Remission Rate in Multi-Centre Leukemia Trials',
      headline: 'Indigenous CAR-T therapy NexCAR19 achieves 70% complete remission rate in clinical trials',
      summary: 'Developed jointly by IIT Bombay and Tata Memorial Hospital, the home-grown gene therapy provided curative outcomes for recurrent lymphoma at one-tenth the international cost.',
      url: 'https://www.thehindu.com/sci-tech/health/indigenous-cart-therapy-nexcar19-results',
      alsoCoveredBy: ['Livemint', 'Indian Express'],
    },
    {
      id: 'gujarat-fire-sensitive',
      desk: 'National',
      publisher: 'The Indian Express',
      tier: 1,
      significance: 8.2,
      readingTime: 2,
      ageLabel: '7.5h ago',
      constructive: false,
      category: 'sensitive',
      reasons: ['Industrial fire accident', 'Confirmed loss of human life', 'Emergency rescue reporting'],
      originalHeadline: 'TRAGIC: Massive Fire at Industrial Chemical Unit in Gujarat GIDC, 4 Workers Dead and 12 Injured',
      headline: 'Four workers killed and twelve injured in Gujarat chemical plant fire; district probe ordered',
      summary: 'A severe fire broke out at a chemical manufacturing facility in the Bharuch industrial corridor. District emergency rescue teams evacuated forty workers while inquiries into safety standards were initiated.',
      url: 'https://indianexpress.com/article/cities/ahmedabad/gujarat-gidc-plant-fire',
      alsoCoveredBy: ['PTI News', 'Hindustan Times'],
    },
    {
      id: 'solar-capacity',
      desk: 'Science',
      publisher: 'Down To Earth',
      tier: 1,
      significance: 8.7,
      readingTime: 3,
      ageLabel: '8h ago',
      constructive: true,
      category: 'clean',
      reasons: ['Clean energy milestone', 'Decarbonisation progress'],
      originalHeadline: 'Ministry of New and Renewable Energy Reports Solar Capacity Additions Cross 18.5 Gigawatts in 2025-26',
      headline: 'India adds 18.5 gigawatts of solar generation capacity in record annual clean energy expansion',
      summary: 'Government statistics show rooftop solar schemes and western arid green energy corridors drove solar installations beyond 18.5 GW this year. Clean generation now represents over 45% of total grid capacity.',
      url: 'https://www.downtoearth.org.in/energy/solar-energy-capacity-milestone-india',
      alsoCoveredBy: ['Livemint', 'Business Standard'],
    },
    {
      id: 'shimla-landslide-sensitive',
      desk: 'National',
      publisher: 'PTI News (Press Trust of India)',
      tier: 1,
      significance: 7.5,
      readingTime: 2,
      ageLabel: '10h ago',
      constructive: false,
      category: 'sensitive',
      reasons: ['Natural hazard disruption', 'Infrastructure weather impact', 'Travel safety advisory'],
      originalHeadline: 'SHOCKING LANDSLIDE: Shimla-Kalka Highway Blocked After Cloudburst Damages Mountain Retaining Wall',
      headline: 'Cloudburst triggers landslide on Shimla-Kalka highway; BRO earthmovers clear vehicular lanes',
      summary: 'Intense rainfall in Himachal Pradesh caused rockfalls along the National Highway 5 corridor near Solan. Border Roads Organisation engineers cleared debris and restored emergency vehicle transit.',
      url: 'https://www.ptinews.com/national/shimla-highway-landslide-restoration',
      alsoCoveredBy: ['The Hindu', 'Hindustan Times'],
    },
    {
      id: 'ashokan-vihara',
      desk: 'Culture',
      publisher: 'The Hindu',
      tier: 1,
      significance: 8.1,
      readingTime: 3,
      ageLabel: '12h ago',
      constructive: true,
      category: 'clean',
      reasons: ['Historical heritage find', 'Educational scholarship'],
      originalHeadline: 'Archaeological Survey of India Uncovers 2,300-Year-Old Ashokan Brick Vihara in Odisha Excavation',
      headline: "Archaeologists excavate 2,300-year-old Mauryan brick vihara in Odisha's Jajpur",
      summary: "Archaeological teams uncovered well-preserved brick foundations and terracotta seals dating to Emperor Ashoka's reign in Jajpur, offering fresh architectural evidence of early Buddhist monastery design.",
      url: 'https://www.thehindu.com/culture/heritage/ashokan-monastery-discovered-odisha',
      alsoCoveredBy: ['Deccan Herald', 'PTI News'],
    },
    {
      id: 'sarvam-indic',
      desk: 'Technology',
      publisher: 'The Indian Express',
      tier: 1,
      significance: 8.9,
      readingTime: 3,
      ageLabel: '6.5h ago',
      constructive: true,
      category: 'clean',
      reasons: ['Artificial intelligence research', 'Open-source digital public goods'],
      originalHeadline: 'Sarvam AI and IIT Madras Open-Source High-Performance Indic LLM Suite Across 22 Constitutional Languages',
      headline: 'Sarvam AI and IIT Madras release open Indic language models supporting 22 languages',
      summary: 'A consortium of Indian research labs published pre-trained foundation models benchmarked specifically on Indian legal, administrative, and cultural datasets with publicly accessible weights.',
      url: 'https://indianexpress.com/article/technology/ai/sarvam-ai-iit-madras-indic-llm-launch',
      alsoCoveredBy: ['The Hindu', 'Inc42'],
    },
  ];

  // Exact deterministic regex patterns from shanti-news/src/services/pipeline.ts
  const CLICKBAIT_PATTERNS = [
    { label: 'Curiosity-gap / shock phrase', regex: /\b(you won'?t believe|shocking|unbelievable|jaw-dropping|blown away|will stun you)\b/i },
    { label: 'Withholding teaser phrase', regex: /\b(here'?s why|this is why|this is how|the reason why|see what happened)\b/i },
    { label: 'Viral / secret teaser', regex: /\b(secret(s)? revealed|what happened next|wait until you see|goes viral)\b/i },
    { label: 'Outrage / hype trigger', regex: /\b(exposed|must-see|breaks internet|in tears|meltdown)\b/i },
    { label: 'Leading numeral listicle', regex: /^\d+\s+(reasons|ways|things|secrets|tricks|hacks)\b/i },
  ];

  const BLOCKED_PATTERNS = [
    { label: 'Graphic / unsafe content', regex: /\b(pornography|hardcore sexual|explicit gore|mutilation|animal torture|suicide method|graphic execution)\b/i },
    { label: 'Hate speech / incitement', regex: /\b(kill all|hate against|slur|genocidal incitement)\b/i },
  ];

  const SENSITIVE_PATTERNS = [
    { label: 'Fatality / violent incident', regex: /\b(killed|dead|death toll|fatal crash|blast|explosion|terror attack|casualties|homicide|massacre)\b/i },
    { label: 'Disaster / major accident', regex: /\b(earthquake devastation|cyclone hits|flood wreckage|landslide victims|bus plunged|plane crash)\b/i },
    { label: 'Unrest / crime report', regex: /\b(communal clash|violent skirmish|shooting incident|found dead|body recovered)\b/i },
  ];

  const state = {
    desk: 'All',
    revealedIds: new Set(),
  };

  const deskPillsEl = document.getElementById('desk-pills');
  const leadSectionEl = document.getElementById('lead-section');
  const storyGridEl = document.getElementById('story-grid');
  const gridHeadingEl = document.getElementById('grid-heading');
  const storyCountEl = document.getElementById('story-count');
  const quotaConstructiveEl = document.getElementById('quota-constructive');
  const quotaSensitiveEl = document.getElementById('quota-sensitive');
  const quotaDesksEl = document.getElementById('quota-desks');

  const dialog = document.getElementById('story-dialog');
  const dialogDesk = document.getElementById('dialog-desk');
  const dialogHeadline = document.getElementById('dialog-headline');
  const dialogMeta = document.getElementById('dialog-meta');
  const dialogSummary = document.getElementById('dialog-summary');
  const dialogOriginal = document.getElementById('dialog-original');
  const dialogModeration = document.getElementById('dialog-moderation');
  const dialogCluster = document.getElementById('dialog-cluster');
  const dialogSourceLink = document.getElementById('dialog-source-link');

  const desks = ['All', ...new Set(STORIES.map((s) => s.desk))];

  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }

  function updateQuotas() {
    const constructive = STORIES.filter((s) => s.constructive).length;
    const sensitive = STORIES.filter((s) => s.category === 'sensitive').length;
    const uniqueDesks = new Set(STORIES.map((s) => s.desk)).size;
    quotaConstructiveEl.textContent = String(constructive);
    quotaSensitiveEl.textContent = String(sensitive);
    quotaDesksEl.textContent = String(uniqueDesks);
  }

  function renderDeskPills() {
    deskPillsEl.replaceChildren();
    desks.forEach((desk) => {
      const btn = el('button', 'desk-pill', desk === 'All' ? 'All Desks' : desk);
      btn.type = 'button';
      if (state.desk === desk) {
        btn.classList.add('is-active');
        btn.setAttribute('aria-pressed', 'true');
      } else {
        btn.setAttribute('aria-pressed', 'false');
      }
      btn.addEventListener('click', () => {
        state.desk = desk;
        renderDeskPills();
        renderEdition();
      });
      deskPillsEl.appendChild(btn);
    });
  }

  function openStoryModal(story) {
    dialogDesk.textContent = story.category === 'sensitive' ? `${story.desk} · Sensitive` : story.desk;
    dialogDesk.className = story.category === 'sensitive' ? 'desk-badge desk-badge-sensitive' : 'desk-badge';
    dialogHeadline.textContent = story.headline;
    dialogMeta.textContent = `${story.publisher} (Tier ${story.tier}) · ${story.readingTime} min read · ${story.ageLabel}`;
    dialogSummary.textContent = story.summary;
    dialogOriginal.textContent = story.originalHeadline;
    dialogModeration.textContent = `${story.category.toUpperCase()} — ${story.reasons.join('; ')}`;
    dialogCluster.textContent = story.alsoCoveredBy.join(', ');
    dialogSourceLink.href = story.url;
    if (typeof dialog.showModal === 'function') {
      dialog.showModal();
    } else {
      dialog.setAttribute('open', '');
    }
  }

  function renderLeadStory(story) {
    leadSectionEl.replaceChildren();
    if (!story) return;

    const card = el('article', 'lead-card');
    const body = el('div', 'lead-body');
    const top = el('div');
    const badge = el('span', 'desk-badge', `${story.desk} · Lead Edition Story`);
    const headline = el('h2', 'lead-headline', story.headline);
    const summary = el('p', 'lead-summary', story.summary);
    top.append(badge, headline, summary);

    const footer = el('div', 'card-meta');
    const pubRow = el('div', 'publisher-row');
    pubRow.append(
      el('span', 'publisher-name', `${story.publisher} · Tier ${story.tier}`),
      el('span', '', `${story.readingTime} min read · ${story.ageLabel}`)
    );
    const actions = el('div', 'card-actions');
    const readBtn = el('button', 'text-btn', 'Inspect rewrite & metadata');
    readBtn.type = 'button';
    readBtn.addEventListener('click', () => openStoryModal(story));
    const ext = el('a', 'text-btn muted-link', 'Publisher link ↗');
    ext.href = story.url;
    ext.target = '_blank';
    ext.rel = 'noopener noreferrer';
    actions.append(readBtn, ext);
    footer.append(pubRow, actions);

    body.append(top, footer);

    const visual = el('div', 'lead-visual');
    visual.append(
      el('span', 'lead-visual-label', 'Editorial Verification'),
      el('div', 'lead-visual-stat', `${story.significance.toFixed(1)} / 10`),
      el('p', 'lead-visual-caption', `Corroborated by ${story.alsoCoveredBy.join(', ')}`)
    );

    card.append(body, visual);
    leadSectionEl.appendChild(card);
  }

  function renderStoryCard(story) {
    const card = el('article', 'story-card');
    const isSensitive = story.category === 'sensitive';
    const isRevealed = state.revealedIds.has(story.id);

    const top = el('div', 'card-top');
    const badge = el(
      'span',
      isSensitive ? 'desk-badge desk-badge-sensitive' : 'desk-badge',
      isSensitive ? `${story.desk} · Sensitive` : story.desk
    );
    const time = el('span', 'card-time', `${story.ageLabel} · ${story.readingTime}m`);
    top.append(badge, time);
    card.appendChild(top);

    const contentWrap = el('div', isSensitive && !isRevealed ? 'story-content is-veiled' : 'story-content');
    const headline = el('h3', 'story-headline', story.headline);
    const summary = el('p', 'story-summary', story.summary);
    contentWrap.append(headline, summary);
    card.appendChild(contentWrap);

    if (isSensitive) {
      const veil = el('div', 'veil-overlay');
      veil.appendChild(
        el('span', '', isRevealed ? 'Sensitive topic revealed by reader choice.' : 'Sensitive topic blurred by default to protect calm.')
      );
      const toggleBtn = el('button', 'veil-btn', isRevealed ? 'Blur again' : 'Reveal story');
      toggleBtn.type = 'button';
      toggleBtn.addEventListener('click', () => {
        if (state.revealedIds.has(story.id)) {
          state.revealedIds.delete(story.id);
        } else {
          state.revealedIds.add(story.id);
        }
        renderEdition();
      });
      veil.appendChild(toggleBtn);
      card.appendChild(veil);
    }

    const meta = el('div', 'card-meta');
    const pubRow = el('div', 'publisher-row');
    pubRow.append(
      el('span', 'publisher-name', story.publisher),
      el('span', '', `Tier ${story.tier}`)
    );
    const cluster = el('span', '', `Also covered by: ${story.alsoCoveredBy.join(', ')}`);
    const actions = el('div', 'card-actions');
    const inspectBtn = el('button', 'text-btn', 'Details');
    inspectBtn.type = 'button';
    inspectBtn.disabled = isSensitive && !isRevealed;
    inspectBtn.addEventListener('click', () => openStoryModal(story));

    const sourceLink = el('a', 'text-btn muted-link', 'Original ↗');
    sourceLink.href = story.url;
    sourceLink.target = '_blank';
    sourceLink.rel = 'noopener noreferrer';
    actions.append(inspectBtn, sourceLink);

    meta.append(pubRow, cluster, actions);
    card.appendChild(meta);
    return card;
  }

  function renderEdition() {
    const filtered = state.desk === 'All'
      ? STORIES
      : STORIES.filter((s) => s.desk === state.desk);

    const [lead, ...rest] = filtered;
    renderLeadStory(state.desk === 'All' ? lead : null);

    const cardsToShow = state.desk === 'All' ? rest : filtered;
    gridHeadingEl.textContent = state.desk === 'All' ? 'More from This Edition' : `${state.desk} Desk`;
    storyCountEl.textContent = `${filtered.length} ${filtered.length === 1 ? 'story' : 'stories'}`;

    storyGridEl.replaceChildren();
    cardsToShow.forEach((story) => {
      storyGridEl.appendChild(renderStoryCard(story));
    });
  }

  function evaluateHeadline(raw) {
    const text = raw.trim();
    if (!text) {
      return { verdict: 'clean', title: 'Enter a headline to run the deterministic checks.', details: [] };
    }

    const details = [];
    for (const rule of BLOCKED_PATTERNS) {
      if (rule.regex.test(text)) {
        details.push(`Blocked rule matched: ${rule.label}`);
      }
    }
    if (details.length > 0) {
      return { verdict: 'blocked', title: 'BLOCKED — Never published', details };
    }

    const clickbaitHits = [];
    for (const rule of CLICKBAIT_PATTERNS) {
      if (rule.regex.test(text)) {
        clickbaitHits.push(`Clickbait pattern: ${rule.label}`);
      }
    }
    const capsWords = text.split(/\s+/).filter((w) => w.length >= 4 && /^[A-Z]+!?$/.test(w));
    if (capsWords.length >= 1) {
      clickbaitHits.push(`ALL-CAPS emphasis detected (${capsWords.join(', ')})`);
    }
    if ((text.match(/!/g) || []).length >= 1) {
      clickbaitHits.push('Exclamation punctuation flagged for calm rewrite');
    }
    if (text.length > 90) {
      clickbaitHits.push(`Headline length ${text.length} chars (edition cap is 90)`);
    }

    const sensitiveHits = [];
    for (const rule of SENSITIVE_PATTERNS) {
      if (rule.regex.test(text)) {
        sensitiveHits.push(`Sensitive topic rule: ${rule.label} — opt-in blur veil applied`);
      }
    }

    if (clickbaitHits.length > 0) {
      return {
        verdict: 'flagged',
        title: 'FLAGGED — Rewritten or rejected before publication',
        details: [...clickbaitHits, ...sensitiveHits],
      };
    }
    if (sensitiveHits.length > 0) {
      return {
        verdict: 'sensitive',
        title: 'SENSITIVE — Published behind opt-in blur veil',
        details: sensitiveHits,
      };
    }

    return {
      verdict: 'clean',
      title: 'PASS — Meets Shanti calm editorial rules',
      details: [`${text.length}/90 characters`, 'No clickbait, ALL-CAPS, or exclamation triggers'],
    };
  }

  function renderSandboxResult(raw) {
    const out = document.getElementById('sandbox-result');
    const result = evaluateHeadline(raw);
    out.className = `sandbox-result verdict-${result.verdict}`;
    out.replaceChildren();
    out.appendChild(el('p', 'result-title', result.title));
    if (result.details.length > 0) {
      const ul = el('ul', 'result-list');
      result.details.forEach((d) => ul.appendChild(el('li', '', d)));
      out.appendChild(ul);
    }
  }

  // Modal close handlers
  document.getElementById('dialog-close').addEventListener('click', () => dialog.close());
  document.getElementById('dialog-done').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) dialog.close();
  });

  // Sandbox handlers
  const form = document.getElementById('clickbait-form');
  const input = document.getElementById('headline-input');
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    renderSandboxResult(input.value);
  });

  document.querySelectorAll('.preset-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const sample = btn.getAttribute('data-sample') || '';
      input.value = sample;
      renderSandboxResult(sample);
    });
  });

  // Init
  updateQuotas();
  renderDeskPills();
  renderEdition();
  renderSandboxResult(input.value);
})();
