/* Wonderwall Stage 1 — sticker-poster shell */
(function () {
  "use strict";

  var D = window.WonderwallData;
  var C = window.WonderwallCovers;
  var STORAGE_DEMO = "wonderwall_demo";
  var STORAGE_FEEDBACK = "wonderwall_feedback";
  var VIEWS = ["home", "series", "map", "star", "you", "story"];
  var TAB_VIEWS = ["home", "map", "star", "you"];
  var HOME_FEED_PAGE_SIZE = 3;

  var state = {
    persona: "career-curious",
    day: 1,
    interests: [],
    onboardingDone: false,
    category: "all",
    searchQuery: "",
    feedbackEmoji: null,
    saved: {},
    activeSeriesId: null,
    activeStoryId: null,
    storyMode: "read",
    mapFilters: [],
    mapSelectedPin: null,
    mapIncludeCommunity: false,
    mapMode: "explore",
    bonusXp: 0,
    badgesEarned: {},
    placeStatus: {},
    discoveryHistory: [],
    youPanel: "profile",
    sharedOnce: false,
    homeFeedPage: 0,
    storiesOpened: {},
    watchedOnce: false,
    goTogetherDone: false,
    customPins: [],
    pinEnhancements: {},
    reviewsLeft: 0,
    storyTips: 0,
    contributeSource: "gmaps",
    gmapsMode: "import",
    addPlaceStatus: "want",
  };

  var els = {};
  var toastTimer = null;
  var shareState = {
    storyId: null,
    messageIndex: -1,
    writingTimer: null,
    mode: "story",
  };
  var starState = {
    mode: "wonderwall",
    placeId: null,
    storyId: null,
    placeUrls: [],
    areas: [],
    areaNote: "",
    selfieUrl: null,
    script: null,
    creating: false,
    progressTimer: null,
    captionTimer: null,
    slideTimer: null,
    speaking: false,
  };
  var mapState = {
    map: null,
    layer: null,
    markers: {},
    youMarker: null,
    ready: false,
  };
  var reduceMotion =
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function readJson(key, fallback) {
    try {
      var raw = localStorage.getItem(key);
      if (!raw) return fallback;
      return JSON.parse(raw);
    } catch (e) {
      return fallback;
    }
  }

  function writeJson(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (e) {
      /* ignore */
    }
  }

  function loadDemoState() {
    var saved = readJson(STORAGE_DEMO, null);
    if (!saved) return;
    if (saved.persona) state.persona = saved.persona;
    if (saved.day) state.day = saved.day;
    if (Array.isArray(saved.interests)) state.interests = saved.interests;
    if (typeof saved.onboardingDone === "boolean") {
      state.onboardingDone = saved.onboardingDone;
    }
    if (saved.saved && typeof saved.saved === "object") state.saved = saved.saved;
    if (typeof saved.bonusXp === "number") state.bonusXp = saved.bonusXp;
    if (saved.badgesEarned && typeof saved.badgesEarned === "object") {
      state.badgesEarned = saved.badgesEarned;
    }
    if (saved.placeStatus && typeof saved.placeStatus === "object") {
      state.placeStatus = saved.placeStatus;
    }
    if (Array.isArray(saved.discoveryHistory)) {
      state.discoveryHistory = saved.discoveryHistory;
    }
    if (typeof saved.mapIncludeCommunity === "boolean") {
      state.mapIncludeCommunity = saved.mapIncludeCommunity;
    }
    if (typeof saved.sharedOnce === "boolean") state.sharedOnce = saved.sharedOnce;
    if (saved.storiesOpened && typeof saved.storiesOpened === "object") {
      state.storiesOpened = saved.storiesOpened;
    }
    if (typeof saved.watchedOnce === "boolean") state.watchedOnce = saved.watchedOnce;
    if (typeof saved.goTogetherDone === "boolean") {
      state.goTogetherDone = saved.goTogetherDone;
    }
    if (Array.isArray(saved.customPins)) state.customPins = saved.customPins;
    if (saved.pinEnhancements && typeof saved.pinEnhancements === "object") {
      state.pinEnhancements = saved.pinEnhancements;
    }
    if (Array.isArray(saved.mapFilters)) state.mapFilters = saved.mapFilters;
    if (typeof saved.reviewsLeft === "number") state.reviewsLeft = saved.reviewsLeft;
    if (typeof saved.storyTips === "number") state.storyTips = saved.storyTips;
  }

  function bootstrapMyMapSeeds() {
    var before = Object.keys(state.placeStatus).length;
    ensureMyMapSeedStatus();
    if (Object.keys(state.placeStatus).length !== before) saveDemoState();
  }

  function saveDemoState() {
    writeJson(STORAGE_DEMO, {
      persona: state.persona,
      day: state.day,
      interests: state.interests,
      onboardingDone: state.onboardingDone,
      saved: state.saved,
      bonusXp: state.bonusXp,
      badgesEarned: state.badgesEarned,
      placeStatus: state.placeStatus,
      discoveryHistory: state.discoveryHistory,
      mapIncludeCommunity: state.mapIncludeCommunity,
      sharedOnce: state.sharedOnce,
      storiesOpened: state.storiesOpened,
      watchedOnce: state.watchedOnce,
      goTogetherDone: state.goTogetherDone,
      customPins: state.customPins,
      pinEnhancements: state.pinEnhancements,
      mapFilters: state.mapFilters,
      reviewsLeft: state.reviewsLeft,
      storyTips: state.storyTips,
    });
  }

  function resetDemo() {
    try {
      localStorage.removeItem(STORAGE_DEMO);
    } catch (e) {
      /* ignore */
    }
    state.persona = "career-curious";
    state.day = 1;
    state.interests = [];
    state.onboardingDone = false;
    state.bonusXp = 0;
    state.badgesEarned = {};
    state.placeStatus = {};
    state.discoveryHistory = [];
    state.mapIncludeCommunity = false;
    state.mapMode = "explore";
    state.sharedOnce = false;
    state.storiesOpened = {};
    state.watchedOnce = false;
    state.goTogetherDone = false;
    state.customPins = [];
    state.pinEnhancements = {};
    state.mapFilters = [];
    state.reviewsLeft = 0;
    state.storyTips = 0;
    state.homeFeedPage = 0;
    state.youPanel = "profile";
    ensureMyMapSeedStatus();
    saveDemoState();
    state.saved = {};
    state.category = "all";
    closeSheet("demo-sheet");
    showOnboarding(true);
    navigate("home");
    renderAll({ animateFeed: false });
    showToast("Demo reset");
  }

  function progressDotsHtml(episode, total) {
    var html = '<div class="progress-dots" aria-label="Episode ' + episode + " of " + total + '">';
    html +=
      '<span class="progress-dots__label">Episode ' +
      episode +
      " of " +
      total +
      " in this series</span><div class=\"progress-dots__row\">";
    for (var i = 1; i <= total; i++) {
      html +=
        '<span class="progress-dot' +
        (i === episode ? " progress-dot--active" : "") +
        (i < episode ? " progress-dot--done" : "") +
        '"></span>';
    }
    html += "</div></div>";
    return html;
  }

  function renderSeriesDetail(seriesId) {
    var listMode = $("series-list-mode");
    var detailMode = $("series-detail-mode");
    var series = D.getSeriesById(seriesId);
    if (!series) {
      listMode.hidden = false;
      detailMode.hidden = true;
      renderSeriesPage();
      return;
    }
    listMode.hidden = true;
    detailMode.hidden = false;

    var episodes = D.getSeriesEpisodes(seriesId);
    var pct = (series.progressByDay && series.progressByDay[state.day]) || 0;
    var r = 18;
    var c = 2 * Math.PI * r;
    var offset = c - (pct / 100) * c;

    detailMode.innerHTML =
      '<button type="button" class="btn btn--ghost" data-action="series-list" style="margin-bottom:12px">← All series</button>' +
      '<article class="series-detail">' +
      '<div class="poster poster--hero" style="background:' +
      series.coverColor +
      ';aspect-ratio:16/11;border-radius:22px;border:var(--outline);box-shadow:var(--shadow);overflow:hidden">' +
      C.makeCover(series.id, series.coverColor, series.motif) +
      "</div>" +
      '<h2 class="series-detail__title">' +
      escapeHtml(series.title) +
      "</h2>" +
      '<p class="speech-bubble">' +
      escapeHtml(series.tension) +
      "</p>" +
      '<div class="progress-ring-wrap">' +
      '<svg class="progress-ring" viewBox="0 0 44 44"><circle class="progress-ring__track" cx="22" cy="22" r="' +
      r +
      '"></circle><circle class="progress-ring__value" cx="22" cy="22" r="' +
      r +
      '" stroke-dasharray="' +
      c +
      '" stroke-dashoffset="' +
      offset +
      '"></circle></svg>' +
      "<span class=\"series-card__meta\">" +
      episodes.length +
      " episodes · " +
      pct +
      "% · " +
      Math.min(
        episodes.length,
        Math.round((pct / 100) * episodes.length) || (pct > 0 ? 1 : 0)
      ) +
      " of " +
      episodes.length +
      " in this series</span></div>" +
      '<h3 class="section-label">Episodes</h3>' +
      '<ol class="episode-list">' +
      episodes
        .map(function (ep, idx) {
          return (
            '<li><button type="button" class="episode-row" data-action="open-story" data-story-id="' +
            ep.id +
            '">' +
            '<span class="episode-badge" aria-hidden="true">' +
            (ep.episode || idx + 1) +
            "</span>" +
            '<span class="poster poster--thumb" style="background:' +
            ep.coverColor +
            '">' +
            C.makeCover(ep.id + "-thumb", ep.coverColor, ep.motif) +
            "</span>" +
            '<span class="episode-row__copy"><span class="episode-row__title">' +
            escapeHtml(ep.title) +
            '</span><span class="episode-row__meta">' +
            escapeHtml(ep.readTime) +
            (ep.friendFrom ? " · From " + escapeHtml(ep.friendFrom) : "") +
            "</span></span></button></li>"
          );
        })
        .join("") +
      "</ol></article>";
  }

  function renderStory(storyId) {
    var root = $("story-root");
    var story = D.getStoryById(storyId);
    if (!root) return;
    if (!story) {
      root.innerHTML =
        '<div class="placeholder-screen"><h2>Story not found</h2><button type="button" class="btn btn--secondary" data-action="series-list">Back to series</button></div>';
      return;
    }

    var series = D.getSeriesById(story.seriesId);
    var episodes = D.getSeriesEpisodes(story.seriesId);
    var total = episodes.length || series.episodeCount || 1;
    var episodeNum = story.episode || 1;
    var saved = !!state.saved[story.id];
    var mode = state.storyMode || "read";

    var sectionsHtml = (story.sections || [])
      .map(function (sec) {
        if (sec.type === "quote") {
          return (
            '<blockquote class="pull-quote" style="background:' +
            (sec.colour || "#FFC93C") +
            '">' +
            escapeHtml(sec.text) +
            "</blockquote>"
          );
        }
        if (sec.type === "image") {
          var figImg = sec.image || story.image;
          return (
            '<figure class="story-figure">' +
            '<div class="poster" style="background:' +
            (sec.colour || story.coverColor) +
            ';aspect-ratio:5/3;border-radius:18px;border:var(--outline);overflow:hidden">' +
            (figImg
              ? '<img src="' +
                escapeAttr(figImg) +
                '" alt="" loading="lazy" style="width:100%;height:100%;object-fit:cover"/>'
              : C.makeCover(
                  story.id + "-fig",
                  sec.colour || story.coverColor,
                  sec.motif || story.motif
                )) +
            "</div>" +
            (sec.caption
              ? "<figcaption>" + escapeHtml(sec.caption) + "</figcaption>"
              : "") +
            "</figure>"
          );
        }
        return '<p class="story-p">' + escapeHtml(sec.text) + "</p>";
      })
      .join("");

    var watchHtml = story.youtubeId
      ? '<div class="watch-frame"><iframe src="https://www.youtube-nocookie.com/embed/' +
        escapeAttr(story.youtubeId) +
        '" title="Long-form video" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe></div>'
      : '<div class="watch-placeholder"><button type="button" class="watch-play" aria-label="Long-form video placeholder"><span>▶</span></button><p>Long-form video</p></div>';

    root.innerHTML =
      (story.friendFrom
        ? '<div class="friend-banner"><span class="friend-banner__avatar">' +
          escapeHtml(story.friendFrom.charAt(0)) +
          '</span>Sent to you by ' +
          escapeHtml(story.friendFrom) +
          "</div>"
        : "") +
      '<div class="story-cover-wrap">' +
      '<div class="poster story-cover" style="background:' +
      story.coverColor +
      '">' +
      (story.image
        ? '<img src="' +
          escapeAttr(story.image) +
          '" alt="" loading="lazy" style="width:100%;height:100%;object-fit:cover"/>'
        : C.makeCover(story.id + "-story", story.coverColor, story.motif)) +
      "</div>" +
      '<button type="button" class="story-round-btn story-round-btn--back" data-action="back-series" data-series-id="' +
      story.seriesId +
      '" aria-label="Back">←</button>' +
      '<button type="button" class="story-round-btn story-round-btn--save' +
      (saved ? " is-saved" : "") +
      '" data-action="toggle-save" data-story-id="' +
      story.id +
      '" aria-label="' +
      (saved ? "Unsave" : "Save") +
      '" aria-pressed="' +
      (saved ? "true" : "false") +
      '">' +
      (saved ? "★" : "☆") +
      "</button>" +
      "</div>" +
      '<div class="story-sheet">' +
      '<span class="tag">' +
      escapeHtml(series ? series.title : "Series") +
      "</span>" +
      "<h1 class=\"story-title\">" +
      escapeHtml(story.title) +
      "</h1>" +
      '<div class="toggle-rw" role="tablist" aria-label="Read or watch">' +
      '<button type="button" class="toggle-rw__btn' +
      (mode === "read" ? " toggle-rw__btn--active" : "") +
      '" data-action="story-mode" data-mode="read" role="tab" aria-selected="' +
      (mode === "read") +
      '">Read</button>' +
      '<button type="button" class="toggle-rw__btn' +
      (mode === "watch" ? " toggle-rw__btn--active" : "") +
      '" data-action="story-mode" data-mode="watch" role="tab" aria-selected="' +
      (mode === "watch") +
      '">Watch</button>' +
      "</div>" +
      '<p class="speech-bubble speech-bubble--hook">' +
      escapeHtml(story.whyItMatters) +
      "</p>" +
      progressDotsHtml(episodeNum, total) +
      '<div class="story-layer" id="story-layer-read"' +
      (mode === "read" ? "" : " hidden") +
      ">" +
      sectionsHtml +
      '<details class="go-deeper"><summary>Go deeper</summary><p>' +
      escapeHtml(story.goDeeper || "") +
      "</p></details>" +
      whatNextHtml(story.id) +
      "</div>" +
      '<div class="story-layer" id="story-layer-watch"' +
      (mode === "watch" ? "" : " hidden") +
      ">" +
      watchHtml +
      whatNextHtml(story.id) +
      "</div>" +
      "</div>" +
      '<div class="action-bar">' +
      '<button type="button" class="btn btn--primary" data-action="share-story" data-story-id="' +
      story.id +
      '">Share</button>' +
      '<button type="button" class="btn btn--ghost story-save-bar' +
      (saved ? " is-saved" : "") +
      '" data-action="toggle-save" data-story-id="' +
      story.id +
      '" aria-label="Save">' +
      (saved ? "Saved" : "Save") +
      "</button>" +
      "</div>" +
      '<div class="share-influencer-row">' +
      '<button type="button" class="btn btn--secondary btn--block share-influencer-cta" data-action="go-together-story" data-story-id="' +
      story.id +
      '">Share it like I\'m an influencer</button>' +
      '<button type="button" class="info-icon-btn" data-action="influencer-info" aria-label="What does Share it like I\'m an influencer do?" title="About this">' +
      '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">' +
      '<circle cx="12" cy="12" r="9" stroke="currentColor" stroke-width="2.2" />' +
      '<path d="M12 10.5v6" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" />' +
      '<circle cx="12" cy="7.5" r="1.2" fill="currentColor" />' +
      "</svg></button></div>";
  }

  function whatNextHtml(storyId) {
    var steps = D.getNextSteps(storyId);
    if (!steps.length) return "";
    return (
      '<section class="what-next" aria-label="What next">' +
      '<h2 class="what-next__title">What next?</h2>' +
      '<div class="what-next__grid">' +
      steps
        .map(function (s) {
          var series = D.getSeriesById(s.seriesId);
          return (
            '<button type="button" class="what-next-card" data-action="open-story" data-story-id="' +
            escapeAttr(s.id) +
            '">' +
            '<div class="poster what-next-card__poster" style="background:' +
            escapeAttr(s.coverColor) +
            '">' +
            C.makeCover(s.id + "-next", s.coverColor, s.motif) +
            "</div>" +
            '<span class="what-next-card__series">' +
            escapeHtml(series ? series.title : "Series") +
            "</span>" +
            '<p class="what-next-card__title">' +
            escapeHtml(s.title) +
            "</p>" +
            "</button>"
          );
        })
        .join("") +
      "</div></section>"
    );
  }

  function pickShareIndex(avoid) {
    var templates =
      shareState.mode === "mymap" ? D.MY_MAP_SHARE_MESSAGES : D.SHARE_MESSAGES;
    var len = templates.length;
    if (len <= 1) return 0;
    var idx = Math.floor(Math.random() * len);
    if (idx === avoid) idx = (idx + 1) % len;
    return idx;
  }

  function shareLinkForMode() {
    if (shareState.mode === "mymap") return "https://wonderwall.sg/map/you";
    return D.getShareLink(shareState.storyId);
  }

  function applyShareMessage(index, animate) {
    var ta = $("share-message");
    var writing = $("share-writing");
    if (!ta) return;
    var templates =
      shareState.mode === "mymap" ? D.MY_MAP_SHARE_MESSAGES : D.SHARE_MESSAGES;
    if (!templates.length) return;
    shareState.messageIndex = index % templates.length;
    var text;
    if (shareState.mode === "mymap") {
      text = String(templates[shareState.messageIndex]).replace(
        /\{link\}/g,
        shareLinkForMode()
      );
    } else {
      var story = D.getStoryById(shareState.storyId);
      if (!story) return;
      text = D.fillShareMessage(
        templates[shareState.messageIndex],
        story.title,
        story.id
      );
    }
    updateShareActionLinks(text);

    if (shareState.writingTimer) {
      clearTimeout(shareState.writingTimer);
      shareState.writingTimer = null;
    }

    if (!animate || reduceMotion) {
      if (writing) writing.hidden = true;
      ta.hidden = false;
      ta.value = text;
      return;
    }

    ta.hidden = true;
    ta.value = "";
    if (writing) writing.hidden = false;
    shareState.writingTimer = setTimeout(function () {
      if (writing) writing.hidden = true;
      ta.hidden = false;
      ta.value = text;
      shareState.writingTimer = null;
    }, 700);
  }

  function updateShareActionLinks(message) {
    var encoded = encodeURIComponent(message);
    var link = shareLinkForMode();
    var wa = $("btn-share-whatsapp");
    var tg = $("btn-share-telegram");
    var fb = $("btn-share-facebook");
    var li = $("btn-share-linkedin");
    if (wa) wa.href = "https://wa.me/?text=" + encoded;
    if (tg) {
      tg.href =
        "https://t.me/share/url?url=" +
        encodeURIComponent(link) +
        "&text=" +
        encoded;
    }
    if (fb) {
      fb.href =
        "https://www.facebook.com/sharer/sharer.php?u=" +
        encodeURIComponent(link);
    }
    if (li) {
      li.href =
        "https://www.linkedin.com/sharing/share-offsite/?url=" +
        encodeURIComponent(link);
    }
  }

  function copyShareForApp(appName) {
    var ta = $("share-message");
    var text = (ta && ta.value) || shareLinkForMode();
    var done = function () {
      showToast("Copied — paste into " + appName);
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done, function () {
        fallbackCopy(text);
        done();
      });
    } else {
      fallbackCopy(text);
      done();
    }
  }

  function renderSharePreview(story) {
    var preview = $("share-preview");
    if (!preview) return;
    if (shareState.mode === "mymap") {
      var count = Object.keys(state.placeStatus).length;
      preview.innerHTML =
        '<div class="share-preview__card">' +
        '<div class="poster share-preview__poster" style="background:' +
        D.COLOURS.mint +
        '">' +
        C.makeCover("my-map-share", D.COLOURS.mint, "bus") +
        "</div>" +
        '<div class="share-preview__body">' +
        '<p class="share-preview__brand">Wonderwall.sg</p>' +
        '<p class="share-preview__title">My Singapore map</p>' +
        '<p class="share-preview__tagline">' +
        count +
        " places marked · been &amp; want-to-go</p>" +
        '<p class="share-preview__link">' +
        escapeHtml(shareLinkForMode()) +
        "</p>" +
        "</div></div>";
      return;
    }
    if (!story) return;
    var series = D.getSeriesById(story.seriesId);
    var link = D.getShareLink(story.id);
    preview.innerHTML =
      '<div class="share-preview__card">' +
      '<div class="poster share-preview__poster" style="background:' +
      escapeAttr(story.coverColor) +
      '">' +
      C.makeCover(story.id + "-share", story.coverColor, story.motif) +
      "</div>" +
      '<div class="share-preview__body">' +
      '<p class="share-preview__brand">Wonderwall.sg</p>' +
      '<p class="share-preview__title">' +
      escapeHtml(story.title) +
      "</p>" +
      '<p class="share-preview__tagline">' +
      escapeHtml(story.whyItMatters || (series ? series.tension : "")) +
      "</p>" +
      '<p class="share-preview__link">' +
      escapeHtml(link) +
      "</p>" +
      "</div></div>";
  }

  function openShareSheet(storyId) {
    var story = D.getStoryById(storyId);
    if (!story) return;
    shareState.mode = "story";
    shareState.storyId = storyId;
    renderSharePreview(story);
    var influencerRow = $("share-influencer-row");
    if (influencerRow) influencerRow.hidden = false;
    openSheet("share-sheet");
    applyShareMessage(pickShareIndex(shareState.messageIndex), true);
    state.sharedOnce = true;
    saveDemoState();
    syncBadges();
  }

  function openMyMapShareSheet() {
    shareState.mode = "mymap";
    shareState.storyId = null;
    renderSharePreview(null);
    var influencerRow = $("share-influencer-row");
    if (influencerRow) influencerRow.hidden = true;
    openSheet("share-sheet");
    applyShareMessage(pickShareIndex(shareState.messageIndex), true);
    state.sharedOnce = true;
    saveDemoState();
    syncBadges();
  }

  function openGoTogetherWithStory(storyId) {
    if (!storyId || !D.getStoryById(storyId)) {
      showToast("Pick a story first");
      return;
    }
    closeSheet("share-sheet");
    starState.storyId = storyId;
    starState.areas = [];
    navigate("star");
    renderStarStudio();
    showToast("Story ready in Go Together");
  }

  function shuffleShareMessage() {
    if (shareState.mode !== "mymap" && !shareState.storyId) return;
    applyShareMessage(pickShareIndex(shareState.messageIndex), true);
  }

  function copyShareLink() {
    if (shareState.mode !== "mymap" && !shareState.storyId) return;
    var link = shareLinkForMode();
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(link).then(
        function () {
          showToast("Link copied");
        },
        function () {
          fallbackCopy(link);
        }
      );
    } else {
      fallbackCopy(link);
    }
  }

  function fallbackCopy(text) {
    var ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.left = "-9999px";
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand("copy");
      showToast("Link copied");
    } catch (e) {
      showToast(text);
    }
    document.body.removeChild(ta);
  }

  function openMyMapMode() {
    state.mapMode = "mine";
    state.mapSelectedPin = null;
    navigate("map");
    refreshMapPins();
    focusMapForMode();
  }

  function $(id) {
    return document.getElementById(id);
  }

  function showToast(msg) {
    var t = els.toast;
    t.textContent = msg;
    t.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      t.hidden = true;
    }, 2200);
  }

  function greetingText() {
    var h = new Date().getHours();
    if (h < 12) return D.GREETINGS.morning;
    if (h < 18) return D.GREETINGS.afternoon;
    return D.GREETINGS.evening;
  }

  function seriesTitle(seriesId) {
    var s = D.getSeriesById(seriesId);
    return s ? s.title : "Series";
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function escapeAttr(str) {
    return escapeHtml(str).replace(/'/g, "&#39;");
  }

  function posterHtml(item, sizeClass) {
    var colour = item.coverColor || "#FFC93C";
    var motif = item.motif || "hdb";
    var seed = item.id || item.label || colour;
    var svg = C.makeCover(seed, colour, motif);
    if (item.image) {
      return (
        '<div class="poster ' +
        (sizeClass || "") +
        '" role="img" aria-label="' +
        escapeAttr(item.title || item.label || "Cover") +
        '">' +
        '<img src="' +
        escapeAttr(item.image) +
        '" alt="" loading="lazy" style="width:100%;height:100%;object-fit:cover"/>' +
        "</div>"
      );
    }
    return (
      '<div class="poster ' +
      (sizeClass || "") +
      '" style="background:' +
      colour +
      '" role="img" aria-label="' +
      escapeAttr(item.title || item.label || "Cover") +
      '">' +
      svg +
      "</div>"
    );
  }

  function getOrderedStories() {
    return D.getFeedOrder(state.persona, state.day, state.interests);
  }

  function filterByCategory(stories) {
    if (state.category === "all") return stories;
    return stories.filter(function (s) {
      return s.category === state.category;
    });
  }

  function parseHash() {
    var raw = (location.hash || "#home").replace(/^#/, "");
    var parts = raw.split("/");
    var view = parts[0] || "home";
    if (VIEWS.indexOf(view) === -1) view = "home";
    return { view: view, id: parts[1] || null };
  }

  function navigate(view, id) {
    var next = id ? "#" + view + "/" + id : "#" + view;
    if (location.hash !== next) location.hash = next;
    else applyRoute();
  }

  function openStory(id) {
    state.storyMode = "read";
    if (id) {
      state.storiesOpened[id] = true;
      saveDemoState();
      syncBadges();
    }
    navigate("story", id);
  }

  function openSeriesDetail(id) {
    navigate("series", id);
  }

  function applyRoute() {
    var route = parseHash();
    var view = route.view;
    state.activeStoryId = view === "story" ? route.id : null;
    state.activeSeriesId = view === "series" ? route.id : null;

    VIEWS.forEach(function (v) {
      var section = $("view-" + v);
      if (!section) return;
      var active = v === view;
      section.hidden = !active;
      section.classList.toggle("view--active", active);
    });

    var tabTarget = view === "story" || view === "series" ? "home" : view;
    document.querySelectorAll(".tab").forEach(function (btn) {
      var on = btn.getAttribute("data-tab") === tabTarget;
      btn.classList.toggle("tab--active", on);
      if (on) btn.setAttribute("aria-current", "page");
      else btn.removeAttribute("aria-current");
    });

    var hideChrome = view === "story";
    var hideHomeChips =
      view === "story" || view === "map" || view === "star" || view === "you";
    var showFabs = view === "home";
    document.querySelector(".top-bar").hidden = hideChrome;
    document.querySelector(".chips-row").hidden = hideHomeChips;
    document.querySelector(".tab-bar").hidden = hideChrome;
    els.btnDemo.hidden = !showFabs;
    els.btnFeedback.hidden = !showFabs;
    document.querySelector(".main").classList.toggle("main--story", hideChrome);
    document.querySelector(".main").classList.toggle("main--map", view === "map");

    if (view === "you") renderYou();
    if (view === "series") {
      if (state.activeSeriesId) renderSeriesDetail(state.activeSeriesId);
      else renderSeriesPage();
    }
    if (view === "story") renderStory(state.activeStoryId);
    if (view === "map") initOrRefreshMap();
    if (view === "star") renderStarStudio();
    window.scrollTo(0, 0);
  }

  function flipReorder(container, renderFn) {
    var cards = Array.prototype.slice.call(
      container.querySelectorAll("[data-story-id]")
    );
    var first = {};
    cards.forEach(function (el) {
      first[el.getAttribute("data-story-id")] = el.getBoundingClientRect();
    });

    renderFn();

    if (reduceMotion || !cards.length) return;

    var nextCards = Array.prototype.slice.call(
      container.querySelectorAll("[data-story-id]")
    );
    nextCards.forEach(function (el) {
      var id = el.getAttribute("data-story-id");
      var prev = first[id];
      if (!prev) return;
      var last = el.getBoundingClientRect();
      var dx = prev.left - last.left;
      var dy = prev.top - last.top;
      if (Math.abs(dx) < 1 && Math.abs(dy) < 1) return;
      el.style.transform = "translate(" + dx + "px," + dy + "px)";
      el.style.transition = "transform 0s";
      requestAnimationFrame(function () {
        el.style.transition = "transform 400ms cubic-bezier(0.34, 1.56, 0.64, 1)";
        el.style.transform = "";
      });
    });
  }

  function renderChips() {
    els.chips.innerHTML = D.CATEGORIES.map(function (c) {
      var active = c.id === state.category ? " chip--active" : "";
      return (
        '<button type="button" class="chip' +
        active +
        '" data-category="' +
        c.id +
        '" role="tab" aria-selected="' +
        (c.id === state.category) +
        '">' +
        escapeHtml(c.label) +
        "</button>"
      );
    }).join("");
  }

  function renderInterestBars(target, bars) {
    var labels = {
      careers: "Careers",
      life: "Life",
      makan: "Makan",
      heritage: "Heritage",
      heroes: "Heroes",
      arts: "Arts",
    };
    target.innerHTML = Object.keys(bars)
      .map(function (k) {
        var v = bars[k];
        return (
          '<div class="interest-bar">' +
          '<span class="interest-bar__label">' +
          escapeHtml(labels[k] || k) +
          "</span>" +
          '<div class="interest-bar__track" aria-hidden="true">' +
          '<div class="interest-bar__fill" data-width="' +
          v +
          '"></div>' +
          "</div>" +
          '<span class="interest-bar__value">' +
          v +
          "</span>" +
          "</div>"
        );
      })
      .join("");

    requestAnimationFrame(function () {
      target.querySelectorAll(".interest-bar__fill").forEach(function (fill) {
        fill.style.width = fill.getAttribute("data-width") + "%";
      });
    });
  }

  function storyCardHtml(story, sizeClass, delay) {
    var series = seriesTitle(story.seriesId);
    var rise = reduceMotion
      ? ""
      : ' rise-in" style="animation-delay:' + (delay || 0) + "ms";
    return (
      '<button type="button" class="story-card' +
      rise +
      '" data-story-id="' +
      story.id +
      '" data-action="open-story">' +
      posterHtml(story, sizeClass || "poster--card") +
      '<div class="story-card__body">' +
      '<h3 class="card-title">' +
      escapeHtml(story.title) +
      "</h3>" +
      '<div class="meta-row">' +
      '<span class="tag">' +
      escapeHtml(series) +
      "</span>" +
      '<span class="time-label">' +
      escapeHtml(story.readTime) +
      "</span>" +
      "</div>" +
      "</div>" +
      "</button>"
    );
  }

  function buildFeedHtml(stories) {
    if (!stories.length) {
      return '<p class="search-empty">No stories in this category yet.</p>';
    }
    var html = "";
    var delay = 0;
    stories.forEach(function (story) {
      html += storyCardHtml(story, "poster--card", delay);
      delay += 60;
    });
    return html;
  }

  function renderHomeFeed(animate) {
    var stories = filterByCategory(getOrderedStories());
    var page = Math.max(0, state.homeFeedPage || 0);
    var start = page * HOME_FEED_PAGE_SIZE;
    var slice = stories.slice(start, start + HOME_FEED_PAGE_SIZE);
    var hasMore = start + HOME_FEED_PAGE_SIZE < stories.length;

    els.greeting.textContent = greetingText();

    function paint() {
      if (els.hero) els.hero.innerHTML = "";
      if (!slice.length) {
        els.feed.innerHTML =
          '<p class="search-empty">No stories in this category yet.</p>';
        return;
      }
      els.feed.innerHTML = buildFeedHtml(slice);
    }

    if (animate) flipReorder(els.feed, paint);
    else paint();

    var nextBtn = $("btn-home-next");
    if (nextBtn) {
      nextBtn.hidden = !hasMore;
      nextBtn.textContent = hasMore ? "Next stories" : "Back to first";
      if (!hasMore && stories.length > HOME_FEED_PAGE_SIZE) {
        nextBtn.hidden = false;
        nextBtn.dataset.wrap = "1";
      } else {
        nextBtn.dataset.wrap = "0";
      }
    }

    if (els.teasers) els.teasers.innerHTML = "";
  }

  function renderSeriesPage() {
    var listMode = $("series-list-mode");
    var detailMode = $("series-detail-mode");
    if (listMode) listMode.hidden = false;
    if (detailMode) {
      detailMode.hidden = true;
      detailMode.innerHTML = "";
    }
    var list = $("series-page-list");
    if (!list) return;
    var r = 18;
    var c = 2 * Math.PI * r;
    list.innerHTML = D.SERIES.map(function (s) {
      var pct = (s.progressByDay && s.progressByDay[state.day]) || 0;
      var offset = c - (pct / 100) * c;
      return (
        '<button type="button" class="series-card series-page-card" data-action="open-series" data-series-id="' +
        s.id +
        '">' +
        posterHtml(s, "") +
        '<div class="series-card__body">' +
        '<h3 class="series-card__title">' +
        escapeHtml(s.title) +
        "</h3>" +
        '<p class="speech-bubble">' +
        escapeHtml(s.tension) +
        "</p>" +
        '<div class="progress-ring-wrap">' +
        '<svg class="progress-ring" viewBox="0 0 44 44" aria-label="' +
        pct +
        '%">' +
        '<circle class="progress-ring__track" cx="22" cy="22" r="' +
        r +
        '"></circle>' +
        '<circle class="progress-ring__value" cx="22" cy="22" r="' +
        r +
        '" stroke-dasharray="' +
        c +
        '" stroke-dashoffset="' +
        offset +
        '"></circle>' +
        "</svg>" +
        "<span class=\"series-card__meta\">" +
        s.episodeCount +
        " episodes · " +
        pct +
        "%</span>" +
        "</div>" +
        "</div>" +
        "</button>"
      );
    }).join("");
  }

  function currentXp() {
    var base = 40;
    var savedCount = Object.keys(state.saved).length;
    var statusCount = Object.keys(state.placeStatus).length;
    return base + state.bonusXp + savedCount * 8 + statusCount * 12;
  }

  function pushHistory(label) {
    state.discoveryHistory = [{ t: Date.now(), label: label }]
      .concat(state.discoveryHistory)
      .slice(0, 12);
  }

  function earnBadge(id) {
    if (state.badgesEarned[id]) return;
    state.badgesEarned[id] = true;
    state.bonusXp += 15;
    saveDemoState();
    showToast("Badge unlocked");
  }

  function syncBadges() {
    if (Object.keys(state.placeStatus).length >= 3) earnBadge("location-adder");
    if (state.reviewsLeft >= 1) earnBadge("reviewer");
    if (
      state.customPins.length ||
      D.COMMUNITY_PINS.some(function (p) {
        return p.contributedByYou;
      })
    ) {
      earnBadge("map-contributor");
    }
    if (state.storyTips >= 1) earnBadge("story-tip");
  }

  function enrichCustomPin(p) {
    var km = D.haversineKm(D.MAP_USER.lat, D.MAP_USER.lng, p.lat, p.lng);
    return Object.assign({}, p, {
      source: p.source || "community",
      distanceKm: km,
      distanceLabel: D.formatDistance(km),
      forYou: false,
    });
  }

  function mapOrigin() {
    return state.mapMode === "mine" ? D.MY_MAP_CENTER : D.MAP_USER;
  }

  function ensureMyMapSeedStatus() {
    var defaults = D.getMyMapSeedDefaults();
    var seedIds = Object.keys(defaults);
    var anySeeded = seedIds.some(function (id) {
      return !!state.placeStatus[id];
    });
    if (anySeeded) return;
    seedIds.forEach(function (id) {
      state.placeStatus[id] = defaults[id];
    });
  }

  function focusMapForMode() {
    if (!mapState.map) return;
    var origin = mapOrigin();
    var zoom = state.mapMode === "mine" ? 13 : 15;
    mapState.map.setView([origin.lat, origin.lng], zoom, {
      animate: !reduceMotion,
    });
    if (mapState.youMarker) {
      mapState.youMarker.setLatLng([origin.lat, origin.lng]);
      mapState.youMarker.setTooltipContent(
        origin.label || "You are here"
      );
    }
  }

  function getVisibleMapPins() {
    var customs = (state.customPins || []).map(enrichCustomPin);
    if (state.mapMode === "mine") {
      ensureMyMapSeedStatus();
      var origin = D.MY_MAP_CENTER;
      var marked = D.getAllPlaces()
        .concat(customs)
        .filter(function (p) {
          return !!state.placeStatus[p.id];
        })
        .map(function (p) {
          return Object.assign({}, p, {
            distanceKm: D.haversineKm(origin.lat, origin.lng, p.lat, p.lng),
            distanceLabel: D.formatDistance(
              D.haversineKm(origin.lat, origin.lng, p.lat, p.lng)
            ),
            personalStatus: state.placeStatus[p.id],
          });
        })
        .sort(function (a, b) {
          return a.distanceKm - b.distanceKm;
        });
      return marked;
    }
    var pins = D.getMapPins(state.persona, state.mapFilters, {
      includeCommunity: state.mapIncludeCommunity,
    });
    if (state.mapIncludeCommunity) {
      customs.forEach(function (c) {
        if (
          !state.mapFilters.length ||
          state.mapFilters.indexOf(c.filter) !== -1
        ) {
          pins.push(c);
        }
      });
    }
    return pins;
  }

  function pinIconHtml(pin) {
    var svg = C.makeCover(pin.id + "-pin", pin.coverColor, pin.motif);
    var community = pin.source === "community";
    var status = state.placeStatus[pin.id];
    var extra = community ? " sticker-pin--community" : "";
    if (status === "been") extra += " sticker-pin--been";
    if (status === "want") extra += " sticker-pin--want";
    return (
      '<div class="sticker-pin' +
      extra +
      '" style="background:' +
      pin.coverColor +
      '">' +
      svg +
      "</div>"
    );
  }

  function renderMapChips() {
    var allBtn = $("btn-map-filter-all");
    var filterBtn = $("btn-map-filter-open");
    var isAll = !state.mapFilters.length;
    if (allBtn) allBtn.classList.toggle("map-mode-btn--active", isAll);
    if (filterBtn) {
      filterBtn.classList.toggle("map-mode-btn--active", !isAll);
      filterBtn.textContent = isAll
        ? "Filter"
        : "Filter (" + state.mapFilters.length + ")";
    }

    var checks = $("map-filter-checks");
    if (checks) {
      checks.innerHTML = D.MAP_FILTERS.map(function (f) {
        var on = state.mapFilters.indexOf(f.id) !== -1;
        return (
          '<label class="map-filter-check">' +
          '<input type="checkbox" data-map-filter-opt="' +
          escapeAttr(f.id) +
          '"' +
          (on ? " checked" : "") +
          " />" +
          "<span>" +
          escapeHtml(f.label) +
          "</span></label>"
        );
      }).join("");
    }

    var cb = $("map-include-community");
    if (cb) {
      cb.checked = !!state.mapIncludeCommunity;
      cb.disabled = state.mapMode === "mine";
    }
    document.querySelectorAll("[data-map-mode]").forEach(function (btn) {
      var on = btn.getAttribute("data-map-mode") === state.mapMode;
      btn.classList.toggle("map-mode-btn--active", on);
    });
    var personalActions = $("map-personal-actions");
    if (personalActions) personalActions.hidden = state.mapMode !== "mine";
    var addFab = $("btn-map-add-place");
    if (addFab) addFab.hidden = state.mapMode !== "mine";
  }

  function setMapFilterPopOpen(open) {
    var pop = $("map-filter-pop");
    var btn = $("btn-map-filter-open");
    if (pop) pop.hidden = !open;
    if (btn) btn.setAttribute("aria-expanded", open ? "true" : "false");
  }

  function applyMapFiltersFromChecks() {
    var selected = [];
    document.querySelectorAll("[data-map-filter-opt]").forEach(function (input) {
      if (input.checked) selected.push(input.getAttribute("data-map-filter-opt"));
    });
    state.mapFilters = selected;
    state.mapSelectedPin = null;
    saveDemoState();
    setMapFilterPopOpen(false);
    refreshMapPins();
  }

  function renderMapSheet(pins) {
    var row = $("map-card-row");
    var title = $("map-sheet-title");
    var preview = $("map-pin-preview");
    if (!row || !title) return;

    if (state.mapMode === "mine") {
      title.textContent = pins.length
        ? "Your Singapore map"
        : "Mark places as been / want-to-go";
    } else {
      var forYouCount = pins.filter(function (p) {
        return p.forYou;
      }).length;
      var communityCount = pins.filter(function (p) {
        return p.source === "community";
      }).length;
      if (forYouCount > 0) title.textContent = "For you · then nearest";
      else if (communityCount) title.textContent = "Wonderwall + community";
      else title.textContent = "Nearest to you";
    }

    var listPins =
      state.mapMode === "explore" ? pins.slice(0, 3) : pins.slice(0, 8);

    if (!listPins.length) {
      row.innerHTML =
        '<p class="map-card-empty">' +
        (state.mapMode === "mine"
          ? "No personal pins yet — mark Been / Want on Explore, tap +, or import from Google Maps."
          : "No pins in this filter.") +
        "</p>";
    } else {
      row.innerHTML = listPins
        .map(function (pin) {
          var active =
            state.mapSelectedPin === pin.id ? " map-mini-card--active" : "";
          var badges = "";
          if (pin.forYou) badges += '<span class="map-for-you">For you</span>';
          if (
            pin.source === "community" ||
            pin.source === "instagram" ||
            pin.source === "tiktok" ||
            pin.source === "gmaps"
          ) {
            var srcLabel =
              pin.source === "instagram"
                ? "Instagram"
                : pin.source === "tiktok"
                  ? "TikTok"
                  : pin.source === "gmaps"
                    ? "Google Maps"
                    : "Community · " + escapeHtml(pin.suggestedBy || "local");
            badges +=
              '<span class="map-community-tag">' + srcLabel + "</span>";
          }
          if (state.placeStatus[pin.id] === "been") {
            badges += '<span class="map-status-tag">Been</span>';
          } else if (state.placeStatus[pin.id] === "want") {
            badges +=
              '<span class="map-status-tag map-status-tag--want">Want</span>';
          }
          return (
            '<button type="button" class="map-mini-card' +
            (pin.source === "wonderwall" ? "" : " map-mini-card--community") +
            active +
            '" data-action="select-map-pin" data-pin-id="' +
            pin.id +
            '">' +
            '<div class="poster" style="background:' +
            pin.coverColor +
            '">' +
            (pin.image
              ? '<img src="' +
                escapeAttr(pin.image) +
                '" alt="" loading="lazy" style="width:100%;height:100%;object-fit:cover"/>'
              : C.makeCover(pin.id + "-mini", pin.coverColor, pin.motif)) +
            "</div>" +
            '<div class="map-mini-card__body">' +
            badges +
            '<p class="map-mini-card__title">' +
            escapeHtml(pin.title) +
            "</p>" +
            '<p class="map-mini-card__meta">' +
            escapeHtml(pin.placeName) +
            " · " +
            escapeHtml(pin.distanceLabel) +
            "</p>" +
            "</div>" +
            "</button>"
          );
        })
        .join("");
    }

    if (preview) {
      if (!state.mapSelectedPin) {
        preview.hidden = true;
        preview.innerHTML = "";
      } else {
        var selected =
          pins.find(function (p) {
            return p.id === state.mapSelectedPin;
          }) || resolvePinById(state.mapSelectedPin);
        if (!selected) {
          preview.hidden = true;
          return;
        }
        var km = D.haversineKm(
          D.MAP_USER.lat,
          D.MAP_USER.lng,
          selected.lat,
          selected.lng
        );
        var status = state.placeStatus[selected.id] || "";
        var sourceLine =
          selected.source === "instagram"
            ? "From Instagram · AI-simulated"
            : selected.source === "tiktok"
              ? "From TikTok · AI-simulated"
              : selected.source === "gmaps"
                ? "From Google Maps · AI-simulated"
                : selected.source === "community"
                  ? "Community · @" + (selected.suggestedBy || "local")
                  : "Wonderwall";
        var enhance = state.pinEnhancements[selected.id];
        var thumb =
          selected.image || (enhance && enhance.photo)
            ? '<img src="' +
              escapeAttr(selected.image || enhance.photo) +
              '" alt="" style="width:100%;height:100%;object-fit:cover"/>'
            : C.makeCover(
                selected.id + "-prev",
                selected.coverColor,
                selected.motif
              );
        var enhanceBlock = enhance
          ? '<div class="map-pin-enhance"><p class="map-pin-preview__hint">Friend visit</p><p class="map-pin-enhance__caption">' +
            escapeHtml(enhance.caption || "") +
            "</p></div>"
          : selected.story
            ? '<p class="map-pin-preview__hint">' +
              escapeHtml(selected.story) +
              "</p>"
            : "";
        var addressLine = selected.address
          ? '<p class="map-pin-preview__meta">' +
            escapeHtml(selected.address) +
            "</p>"
          : "";
        preview.hidden = false;
        preview.innerHTML =
          '<div class="poster poster--thumb" style="background:' +
          selected.coverColor +
          '">' +
          thumb +
          "</div><div>" +
          '<p class="map-pin-preview__title">' +
          escapeHtml(selected.title) +
          "</p>" +
          '<p class="map-pin-preview__meta">' +
          escapeHtml(selected.placeName) +
          " · " +
          escapeHtml(D.formatDistance(km)) +
          "</p>" +
          addressLine +
          '<p class="map-pin-preview__hint">' +
          escapeHtml(sourceLine) +
          "</p>" +
          enhanceBlock +
          '<div class="map-status-actions">' +
          '<button type="button" class="btn btn--ghost' +
          (status === "been" ? " is-active-status" : "") +
          '" data-action="place-status" data-pin-id="' +
          selected.id +
          '" data-status="been">Been</button>' +
          '<button type="button" class="btn btn--ghost' +
          (status === "want" ? " is-active-status" : "") +
          '" data-action="place-status" data-pin-id="' +
          selected.id +
          '" data-status="want">Want to go</button>' +
          (status
            ? '<button type="button" class="btn btn--ghost" data-action="place-status" data-pin-id="' +
              selected.id +
              '" data-status="">Clear</button>'
            : "") +
          '<button type="button" class="btn btn--secondary" data-action="leave-tip" data-pin-id="' +
          selected.id +
          '">Leave a tip</button>' +
          "</div></div>";
      }
    }
  }

  function clearMapMarkers() {
    Object.keys(mapState.markers).forEach(function (id) {
      mapState.map.removeLayer(mapState.markers[id]);
    });
    mapState.markers = {};
  }

  function addPinMarkers(pins) {
    if (!mapState.map || !window.L) return;
    clearMapMarkers();
    pins.forEach(function (pin) {
      var icon = L.divIcon({
        className: "sticker-marker",
        html: pinIconHtml(pin),
        iconSize: [44, 44],
        iconAnchor: [22, 22],
      });
      var marker = L.marker([pin.lat, pin.lng], { icon: icon });
      marker.on("click", function () {
        selectMapPin(pin.id, true);
      });
      marker.addTo(mapState.map);
      mapState.markers[pin.id] = marker;
    });
  }

  function selectMapPin(pinId, fromMarker) {
    state.mapSelectedPin = pinId;
    var pins = getVisibleMapPins();
    renderMapSheet(pins);

    if (mapState.map && mapState.markers[pinId]) {
      var ll = mapState.markers[pinId].getLatLng();
      mapState.map.panTo(ll, { animate: !reduceMotion });
    }

    if (!fromMarker) {
      var card = document.querySelector(
        '.map-mini-card[data-pin-id="' + pinId + '"]'
      );
      if (card) {
        card.scrollIntoView({
          behavior: reduceMotion ? "auto" : "smooth",
          inline: "center",
          block: "nearest",
        });
      }
    }
  }

  function setPlaceStatus(pinId, status) {
    if (!pinId) return;
    if (!status) delete state.placeStatus[pinId];
    else state.placeStatus[pinId] = status;
    var place = D.getMapPinById(pinId);
    pushHistory(
      (status === "been" ? "Been: " : status === "want" ? "Want: " : "Cleared: ") +
        (place ? place.placeName : pinId)
    );
    saveDemoState();
    syncBadges();
    refreshMapPins();
    if (parseHash().view === "you") renderYou();
    showToast(status ? (status === "been" ? "Marked been" : "Want to go") : "Cleared");
  }

  function refreshMapPins() {
    var pins = getVisibleMapPins();
    if (
      state.mapSelectedPin &&
      !pins.some(function (p) {
        return p.id === state.mapSelectedPin;
      })
    ) {
      state.mapSelectedPin = null;
    }
    renderMapChips();
    renderMapSheet(pins);
    addPinMarkers(pins);
  }

  function initOrRefreshMap() {
    renderMapChips();
    if (!window.L) {
      var canvas = $("map-canvas");
      if (canvas) {
        canvas.innerHTML =
          '<div class="placeholder-screen" style="padding:24px"><h2>Map</h2><p>Leaflet failed to load. Check your connection.</p></div>';
      }
      return;
    }

    requestAnimationFrame(function () {
      if (!mapState.map) {
        mapState.map = L.map("map-canvas", {
          zoomControl: false,
          attributionControl: true,
          minZoom: 1,
        }).setView([D.MAP_USER.lat, D.MAP_USER.lng], 15);

        /* OpenFreeMap — free vector tiles, no API key (OSM volunteer raster servers block browsers) */
        if (typeof L.maplibreGL === "function") {
          var glLayer = L.maplibreGL({
            style: "https://tiles.openfreemap.org/styles/positron",
            attribution:
              '<a href="https://openfreemap.org" target="_blank" rel="noopener">OpenFreeMap</a> ' +
              '&copy; <a href="https://www.openmaptiles.org/" target="_blank" rel="noopener">OpenMapTiles</a> ' +
              'data &copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a>',
          }).addTo(mapState.map);
          try {
            glLayer.getMaplibreMap().once("load", function () {
              mapState.map.invalidateSize();
            });
          } catch (err) {
            /* ignore */
          }
        } else {
          /* Fallback: Esri street raster (no key; local prototype only) */
          L.tileLayer(
            "https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}",
            {
              attribution:
                "Tiles &copy; Esri &mdash; Source: Esri, DeLorme, NAVTEQ",
              maxZoom: 18,
            }
          ).addTo(mapState.map);
        }

        L.control.zoom({ position: "topright" }).addTo(mapState.map);

        var youIcon = L.divIcon({
          className: "sticker-marker",
          html: '<div class="you-are-here" title="You are here"></div>',
          iconSize: [22, 22],
          iconAnchor: [11, 11],
        });
        mapState.youMarker = L.marker([D.MAP_USER.lat, D.MAP_USER.lng], {
          icon: youIcon,
          zIndexOffset: 1000,
        }).addTo(mapState.map);
        mapState.youMarker.bindTooltip("You are here", {
          direction: "top",
          offset: [0, -12],
        });

        mapState.ready = true;
      }

      mapState.map.invalidateSize();
      refreshMapPins();
      focusMapForMode();
    });
  }

  function revokeStarUrls() {
    (starState.placeUrls || []).forEach(function (u) {
      try {
        URL.revokeObjectURL(u);
      } catch (e) {
        /* ignore */
      }
    });
    if (starState.selfieUrl && String(starState.selfieUrl).indexOf("blob:") === 0) {
      try {
        URL.revokeObjectURL(starState.selfieUrl);
      } catch (e) {
        /* ignore */
      }
    }
    starState.placeUrls = [];
    starState.selfieUrl = null;
  }

  function stopStarPlayback() {
    if (starState.progressTimer) {
      clearTimeout(starState.progressTimer);
      starState.progressTimer = null;
    }
    if (starState.captionTimer) {
      clearInterval(starState.captionTimer);
      starState.captionTimer = null;
    }
    if (starState.slideTimer) {
      clearInterval(starState.slideTimer);
      starState.slideTimer = null;
    }
    if (window.speechSynthesis) {
      try {
        window.speechSynthesis.cancel();
      } catch (e) {
        /* ignore */
      }
    }
    starState.speaking = false;
    var voiceBtn = $("btn-star-voice");
    if (voiceBtn) voiceBtn.textContent = "Play with voice";
  }

  function renderStarStudio() {
    var storySelect = $("star-story");
    if (!storySelect) return;

    storySelect.innerHTML = D.STORIES.map(function (s) {
      return (
        '<option value="' +
        escapeAttr(s.id) +
        '">' +
        escapeHtml(s.title) +
        "</option>"
      );
    }).join("");
    if (!starState.storyId && D.STORIES[0]) {
      starState.storyId = D.STORIES[0].id;
    }
    if (starState.storyId) storySelect.value = starState.storyId;

    var story = D.getStoryById(starState.storyId);
    var areaOptions = D.getGoAreasForStory(story);
    var allowed = {};
    areaOptions.forEach(function (a) {
      allowed[a.id] = true;
    });
    starState.areas = starState.areas.filter(function (id) {
      return allowed[id];
    });

    var chips = $("go-area-chips");
    if (chips) {
      chips.innerHTML = areaOptions
        .map(function (a) {
          var on = starState.areas.indexOf(a.id) !== -1;
          return (
            '<button type="button" class="go-area-chip' +
            (on ? " go-area-chip--on" : "") +
            '" data-go-area="' +
            escapeAttr(a.id) +
            '" aria-pressed="' +
            (on ? "true" : "false") +
            '">' +
            escapeHtml(a.label) +
            "</button>"
          );
        })
        .join("");
    }

    var noteInput = $("star-area-note");
    if (noteInput && noteInput.value !== starState.areaNote) {
      noteInput.value = starState.areaNote || "";
    }

    updateStarCreateEnabled();
  }

  function updateStarCreateEnabled() {
    var btn = $("btn-star-create");
    if (!btn) return;
    var hasSelfie = !!starState.selfieUrl;
    var hasStory = !!starState.storyId;
    var note = (starState.areaNote || "").trim();
    var hasAreas = starState.areas.length >= 1 || !!note;
    btn.disabled = starState.creating || !hasSelfie || !hasStory || !hasAreas;
  }

  function toggleGoArea(areaId) {
    var idx = starState.areas.indexOf(areaId);
    if (idx === -1) starState.areas.push(areaId);
    else starState.areas.splice(idx, 1);
    renderStarStudio();
  }

  function onStarSelfie(file) {
    if (starState.selfieUrl && starState.selfieUrl.indexOf("blob:") === 0) {
      try {
        URL.revokeObjectURL(starState.selfieUrl);
      } catch (e) {
        /* ignore */
      }
    }
    starState.selfieUrl = file ? URL.createObjectURL(file) : null;
    var el = $("star-selfie-thumb");
    if (el) {
      el.innerHTML = starState.selfieUrl
        ? '<div class="star-thumb star-thumb--round"><img src="' +
          escapeAttr(starState.selfieUrl) +
          '" alt="Your selfie" /></div>'
        : '<p class="star-thumbs__empty">No selfie yet</p>';
    }
    updateStarCreateEnabled();
  }

  function createStarClip() {
    if (starState.creating) return;
    var story =
      D.getStoryById(starState.storyId || ($("star-story") && $("star-story").value));
    if (!story) {
      showToast("Pick a Wonderwall story");
      return;
    }
    if (!starState.selfieUrl) {
      showToast("Add a selfie first");
      return;
    }
    var note = (starState.areaNote || "").trim();
    if (!starState.areas.length && !note) {
      showToast("Pick an area or write your own");
      return;
    }

    starState.creating = true;
    starState.storyId = story.id;
    updateStarCreateEnabled();
    stopStarPlayback();

    var progress = $("star-progress");
    var result = $("star-result");
    var stepEl = $("star-progress-step");
    var fill = $("star-progress-fill");
    if (result) result.hidden = true;
    if (progress) progress.hidden = false;
    if (fill) fill.style.width = "0%";

    var steps = [
      "Reading your story…",
      "Writing “let’s check this out together”…",
      "Stitching your selfie…",
    ];
    var i = 0;
    if (stepEl) stepEl.textContent = steps[0];
    if (fill) fill.style.width = "12%";

    function tick() {
      i += 1;
      if (i < steps.length) {
        if (stepEl) stepEl.textContent = steps[i];
        if (fill) fill.style.width = String(12 + i * 30) + "%";
        starState.progressTimer = setTimeout(tick, reduceMotion ? 200 : 1300);
        return;
      }
      if (fill) fill.style.width = "100%";
      var name = ($("star-name") && $("star-name").value) || "";
      starState.script = D.buildGoTogetherScript(
        name,
        story,
        starState.areas,
        starState.areaNote
      );
      starState.creating = false;
      state.goTogetherDone = true;
      state.watchedOnce = true;
      saveDemoState();
      syncBadges();
      updateStarCreateEnabled();
      if (progress) progress.hidden = true;
      if (result) result.hidden = false;
      buildStarClipPreview(story);
      showToast("Invite clip ready");
    }

    starState.progressTimer = setTimeout(tick, reduceMotion ? 200 : 1300);
  }

  function buildStarClipPreview(story) {
    var slides = $("star-clip-slides");
    var selfie = $("star-clip-selfie");
    var caption = $("star-clip-caption");
    if (!slides || !selfie) return;

    stopStarPlayback();

    var media = [];
    if (story.image) {
      media.push(story.image);
    }
    media.push({
      type: "cover",
      html:
        '<div class="poster star-clip__cover" style="background:' +
        escapeAttr(story.coverColor) +
        '">' +
        C.makeCover(story.id + "-clip-a", story.coverColor, story.motif) +
        "</div>",
    });
    media.push({
      type: "cover",
      html:
        '<div class="poster star-clip__cover" style="background:' +
        escapeAttr(story.coverColor) +
        '">' +
        C.makeCover(story.id + "-clip-b", story.coverColor, story.motif) +
        "</div>",
    });

    slides.innerHTML = media
      .map(function (item, idx) {
        if (typeof item === "string") {
          return (
            '<div class="star-clip__slide' +
            (idx === 0 ? " is-active" : "") +
            '"><img src="' +
            escapeAttr(item) +
            '" alt="" /></div>'
          );
        }
        return (
          '<div class="star-clip__slide' +
          (idx === 0 ? " is-active" : "") +
          '">' +
          item.html +
          "</div>"
        );
      })
      .join("");

    selfie.innerHTML =
      '<img src="' + escapeAttr(starState.selfieUrl) + '" alt="" />';

    var lines = (starState.script && starState.script.lines) || [];
    var lineIdx = 0;
    if (caption) caption.textContent = lines[0] || "";

    var slideEls = slides.querySelectorAll(".star-clip__slide");
    var slideIdx = 0;
    if (!reduceMotion && slideEls.length > 1) {
      starState.slideTimer = setInterval(function () {
        slideEls[slideIdx].classList.remove("is-active");
        slideIdx = (slideIdx + 1) % slideEls.length;
        slideEls[slideIdx].classList.add("is-active");
      }, 2800);
    }
    if (!reduceMotion && lines.length > 1) {
      starState.captionTimer = setInterval(function () {
        lineIdx = (lineIdx + 1) % lines.length;
        if (caption) caption.textContent = lines[lineIdx];
      }, 2500);
    }
  }

  function playStarVoice() {
    if (!starState.script) return;
    var btn = $("btn-star-voice");
    if (!window.speechSynthesis) {
      showToast("Voice not available on this device — captions still play");
      return;
    }
    if (starState.speaking) {
      window.speechSynthesis.cancel();
      starState.speaking = false;
      if (btn) btn.textContent = "Play with voice";
      return;
    }
    try {
      var u = new SpeechSynthesisUtterance(starState.script.full);
      u.rate = 1;
      u.onend = function () {
        starState.speaking = false;
        if (btn) btn.textContent = "Play with voice";
      };
      u.onerror = function () {
        starState.speaking = false;
        if (btn) btn.textContent = "Play with voice";
        showToast("Couldn't play voice — try captions instead");
      };
      starState.speaking = true;
      if (btn) btn.textContent = "Stop voice";
      window.speechSynthesis.speak(u);
    } catch (e) {
      showToast("Voice not available on this device");
    }
  }

  function shareStarClip() {
    var storyId = starState.storyId;
    if (!storyId) {
      showToast("Pick a story first");
      return;
    }
    openShareSheet(storyId);
  }

  function resolvePinById(id) {
    if (!id) return null;
    return (
      D.getMapPinById(id) ||
      (state.customPins || []).find(function (p) {
        return p.id === id;
      }) ||
      null
    );
  }

  function simulateFriendVisit() {
    var story = D.getStoryById(starState.storyId);
    if (!story) {
      showToast("Make a clip first");
      return;
    }
    var storyToPin = {
      "fishball-queue": "albert-fishball",
      "hawker-tuesday": "ojeje-raffles",
      "fort-canning-box": "battle-box",
      "esplanade-cenotaph": "cenotaph-esplanade",
      "garden-city-walk": "lim-bo-seng",
      "postcard-hdb": "civilian-war-memorial",
      "ndp-reunion": "civilian-war-memorial",
      "arts-house-night": "cenotaph-esplanade",
    };
    var mapPin =
      resolvePinById(storyToPin[story.id]) || D.MAP_PINS[0] || null;
    if (!mapPin) {
      showToast("No map pin to enhance");
      return;
    }
    state.pinEnhancements[mapPin.id] = {
      caption:
        "Friend visit after Go Together — “" +
        story.title +
        "”. Loved the vibe; captions + photo added to this pin.",
      photo: story.image || "assets/photos/photo-selfie-cafe.jpg",
      fromStoryId: story.id,
      at: Date.now(),
    };
    state.placeStatus[mapPin.id] = "been";
    state.reviewsLeft += 1;
    state.storyTips += 1;
    state.mapIncludeCommunity = true;
    saveDemoState();
    syncBadges();
    pushHistory("Friend visit · " + mapPin.placeName);
    state.mapMode = "explore";
    state.mapSelectedPin = mapPin.id;
    navigate("map");
    refreshMapPins();
    selectMapPin(mapPin.id, false);
    showToast("Map pin enhanced with visit photos");
  }

  function resetStarStudio() {
    stopStarPlayback();
    revokeStarUrls();
    starState.script = null;
    starState.creating = false;
    starState.areas = [];
    starState.areaNote = "";
    var noteInput = $("star-area-note");
    if (noteInput) noteInput.value = "";
    var selfieInput = $("star-selfie");
    if (selfieInput) selfieInput.value = "";
    onStarSelfie(null);
    var progress = $("star-progress");
    var result = $("star-result");
    if (progress) progress.hidden = true;
    if (result) result.hidden = true;
    renderStarStudio();
    showToast("Ready for another invite");
  }

  function updateGmapsPanels() {
    var mode = state.gmapsMode || "import";
    var importPanel = $("gmaps-import-panel");
    var exportPanel = $("gmaps-export-panel");
    if (importPanel) importPanel.hidden = mode !== "import";
    if (exportPanel) exportPanel.hidden = mode !== "export";
    document.querySelectorAll("[data-gmaps-mode]").forEach(function (btn) {
      var on = btn.getAttribute("data-gmaps-mode") === mode;
      btn.classList.toggle("contribute-tab--active", on);
      btn.setAttribute("aria-selected", on ? "true" : "false");
    });
    var input = $("map-ig-url");
    if (input) input.placeholder = "https://maps.google.com/… or Maps share link";
  }

  function contributeIgPin() {
    var input = $("map-ig-url");
    var raw = (input && input.value.trim()) || "";
    if (!raw) {
      showToast("Paste a Google Maps link first");
      return;
    }
    var demo =
      D.IG_DEMO_PLACES[state.customPins.length % D.IG_DEMO_PLACES.length];
    var pin = Object.assign({}, demo, {
      id: "gmaps-" + Date.now().toString(36),
      source: "gmaps",
      title: "From Google Maps — " + demo.placeName,
      suggestedBy: "You",
      contributedByYou: true,
      sourceUrl: raw,
      story:
        "Imported from Google Maps: " +
        demo.address +
        ". " +
        (demo.story || ""),
      upvotes: 1,
    });
    state.customPins.push(pin);
    state.placeStatus[pin.id] = "want";
    state.reviewsLeft += 1;
    state.mapIncludeCommunity = true;
    state.mapSelectedPin = pin.id;
    if (input) input.value = "";
    saveDemoState();
    syncBadges();
    pushHistory("gmaps import · " + pin.placeName);
    refreshMapPins();
    selectMapPin(pin.id, false);
    showToast("Imported place from Google Maps (demo)");
  }

  function exportPlacesToGmaps() {
    var count = Object.keys(state.placeStatus).length;
    if (!count) {
      showToast("Mark a few places first, then export");
      return;
    }
    var link = "https://maps.google.com/?q=Wonderwall+SG+list+" + count;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(link).then(
        function () {
          showToast("Exported " + count + " places (demo link copied)");
        },
        function () {
          showToast("Exported " + count + " places to Google Maps (demo)");
        }
      );
    } else {
      showToast("Exported " + count + " places to Google Maps (demo)");
    }
    pushHistory("gmaps export · " + count + " places");
    saveDemoState();
  }

  function openAddPlaceSheet() {
    state.mapMode = "mine";
    state.addPlaceStatus = "want";
    var nameInput = $("add-place-name");
    var noteInput = $("add-place-note");
    if (nameInput) nameInput.value = "";
    if (noteInput) noteInput.value = "";
    document.querySelectorAll("[data-add-status]").forEach(function (btn) {
      var on = btn.getAttribute("data-add-status") === "want";
      btn.classList.toggle("segmented__btn--active", on);
    });
    openSheet("add-place-sheet");
  }

  function saveAddedPlace() {
    var nameInput = $("add-place-name");
    var noteInput = $("add-place-note");
    var name = (nameInput && nameInput.value.trim()) || "";
    if (!name) {
      showToast("Add a place name");
      return;
    }
    var note = (noteInput && noteInput.value.trim()) || "";
    var origin = D.MY_MAP_CENTER;
    var jitter = (Math.random() - 0.5) * 0.008;
    var pin = {
      id: "manual-" + Date.now().toString(36),
      filter: "heritage",
      motif: "bus",
      coverColor: D.COLOURS.mint,
      placeName: name,
      title: note || "Added on My map",
      address: "Near " + (origin.label || "you"),
      lat: origin.lat + jitter,
      lng: origin.lng + jitter * 1.2,
      source: "community",
      suggestedBy: "You",
      contributedByYou: true,
      story: note || "Personal pin added from My map.",
      upvotes: 1,
      image: "assets/photos/photo-esplanade.jpg",
    };
    state.customPins.push(pin);
    state.placeStatus[pin.id] = state.addPlaceStatus || "want";
    state.mapSelectedPin = pin.id;
    saveDemoState();
    syncBadges();
    pushHistory("Added place · " + name);
    closeSheet("add-place-sheet");
    refreshMapPins();
    selectMapPin(pin.id, false);
    showToast("Place added to My map");
  }

  function leaveMapTip(pinId) {
    var pin = resolvePinById(pinId) || D.getMapPinById(pinId);
    if (!pin) {
      showToast("Pick a pin first");
      return;
    }
    state.pinEnhancements[pinId] = Object.assign(
      {},
      state.pinEnhancements[pinId] || {},
      {
        caption:
          "Local tip: worth a stop — short queue, good light, and a story worth sharing.",
        photo:
          (state.pinEnhancements[pinId] &&
            state.pinEnhancements[pinId].photo) ||
          pin.image ||
          "assets/photos/photo-hawker.jpg",
        at: Date.now(),
      }
    );
    state.reviewsLeft += 1;
    saveDemoState();
    syncBadges();
    pushHistory("Tip · " + pin.placeName);
    refreshMapPins();
    selectMapPin(pinId, false);
    showToast("Tip added to pin");
  }

  function renderDemoControls() {
    document.querySelectorAll("#demo-time .segmented__btn").forEach(function (btn) {
      var day = Number(btn.getAttribute("data-day"));
      btn.classList.toggle("segmented__btn--active", day === state.day);
    });

    els.demoPersona.innerHTML = D.PERSONAS.map(function (p) {
      var active = p.id === state.persona ? " persona-pill--active" : "";
      return (
        '<button type="button" class="persona-pill' +
        active +
        '" data-persona="' +
        p.id +
        '">' +
        escapeHtml(p.label) +
        "</button>"
      );
    }).join("");

    renderInterestBars(els.demoBars, D.getInterestBars(state.persona, state.day));
  }

  function renderYou() {
    syncBadges();
    var persona = D.PERSONAS.find(function (p) {
      return p.id === state.persona;
    });
    var xpInfo = D.getExplorerLevel(currentXp());
    if (els.youPersonaLabel) {
      els.youPersonaLabel.textContent =
        (persona ? persona.label : "Explorer") +
        " · Day " +
        state.day +
        " · " +
        xpInfo.level.title;
    }
    var nameEl = $("profile-name");
    if (nameEl) nameEl.textContent = "You";

    var avatar = $("profile-avatar");
    if (avatar) {
      avatar.style.background = D.COLOURS.sun;
      avatar.innerHTML = C.makeCover("profile-you", D.COLOURS.sun, "hdb");
    }

    var levelLabel = $("xp-level-label");
    var xpPoints = $("xp-points");
    var xpFill = $("xp-bar-fill");
    var xpNext = $("xp-next-label");
    if (levelLabel) {
      levelLabel.textContent =
        "Level " + xpInfo.level.level + " · " + xpInfo.level.title;
    }
    if (xpPoints) xpPoints.textContent = xpInfo.xp + " XP";
    if (xpFill) xpFill.style.width = Math.round(xpInfo.progress * 100) + "%";
    if (xpNext) {
      xpNext.textContent = xpInfo.next
        ? Math.max(0, xpInfo.next.minXp - xpInfo.xp) +
          " XP to " +
          xpInfo.next.title
        : "Max explorer level (demo)";
    }

    document.querySelectorAll("[data-you-panel]").forEach(function (btn) {
      var on = btn.getAttribute("data-you-panel") === state.youPanel;
      btn.classList.toggle("you-tab--active", on);
      btn.setAttribute("aria-selected", on ? "true" : "false");
    });
    var panelProfile = $("you-panel-profile");
    var panelLb = $("you-panel-leaderboard");
    if (panelProfile) panelProfile.hidden = state.youPanel !== "profile";
    if (panelLb) panelLb.hidden = state.youPanel !== "leaderboard";

    var badges = $("profile-badges");
    if (badges) {
      badges.innerHTML = D.BADGES.map(function (b) {
        var earned = !!state.badgesEarned[b.id];
        return (
          '<div class="badge-card' +
          (earned ? " badge-card--earned" : " badge-card--locked") +
          '">' +
          '<span class="badge-card__icon" aria-hidden="true">' +
          escapeHtml(b.icon) +
          "</span>" +
          '<p class="badge-card__title">' +
          escapeHtml(b.title) +
          "</p>" +
          '<p class="badge-card__desc">' +
          escapeHtml(earned ? b.desc : "Locked — " + b.desc) +
          "</p>" +
          "</div>"
        );
      }).join("");
    }

    var contributed = $("profile-contributed");
    if (contributed) {
      var mine = D.COMMUNITY_PINS.filter(function (p) {
        return p.contributedByYou;
      });
      contributed.innerHTML = mine.length
        ? mine
            .map(function (p) {
              return (
                '<button type="button" class="profile-row" data-action="go-map-pin" data-pin-id="' +
                p.id +
                '"><strong>' +
                escapeHtml(p.placeName) +
                "</strong><span>" +
                escapeHtml(p.title) +
                "</span></button>"
              );
            })
            .join("")
        : '<p class="profile-empty">No contributions yet (demo includes one tip from you).</p>';
    }

    var savedEl = $("profile-saved");
    if (savedEl) {
      var savedIds = Object.keys(state.saved);
      savedEl.innerHTML = savedIds.length
        ? savedIds
            .map(function (id) {
              var s = D.getStoryById(id);
              if (!s) return "";
              return (
                '<button type="button" class="profile-row" data-action="open-story" data-story-id="' +
                id +
                '"><strong>' +
                escapeHtml(s.title) +
                "</strong><span>Saved story</span></button>"
              );
            })
            .join("")
        : '<p class="profile-empty">Save a story to see it here.</p>';
    }

    var myMap = $("profile-my-map");
    if (myMap) {
      var statuses = Object.keys(state.placeStatus);
      myMap.innerHTML = statuses.length
        ? statuses
            .map(function (id) {
              var p = D.getMapPinById(id);
              if (!p) return "";
              return (
                '<button type="button" class="profile-row" data-action="go-map-pin" data-pin-id="' +
                id +
                '"><strong>' +
                escapeHtml(p.placeName) +
                "</strong><span>" +
                (state.placeStatus[id] === "been" ? "Been" : "Want to go") +
                "</span></button>"
              );
            })
            .join("")
        : '<p class="profile-empty">No personal pins yet — use Been / Want on the map.</p>';
    }

    var history = $("profile-history");
    if (history) {
      history.innerHTML = state.discoveryHistory.length
        ? state.discoveryHistory
            .map(function (h) {
              return (
                '<p class="profile-history-row">' +
                escapeHtml(h.label) +
                "</p>"
              );
            })
            .join("")
        : '<p class="profile-empty">Explore the map to build history.</p>';
    }

    if (els.youBars) {
      renderInterestBars(els.youBars, D.getInterestBars(state.persona, state.day));
    }

    var r = 18;
    var c = 2 * Math.PI * r;
    if (els.youSeries) {
      els.youSeries.innerHTML = D.SERIES.map(function (s) {
        var pct = (s.progressByDay && s.progressByDay[state.day]) || 0;
        var offset = c - (pct / 100) * c;
        return (
          '<div class="you-series-item">' +
          '<svg class="progress-ring" viewBox="0 0 44 44" aria-label="' +
          pct +
          '% complete">' +
          '<circle class="progress-ring__track" cx="22" cy="22" r="' +
          r +
          '"></circle>' +
          '<circle class="progress-ring__value" cx="22" cy="22" r="' +
          r +
          '" stroke-dasharray="' +
          c +
          '" stroke-dashoffset="' +
          offset +
          '"></circle>' +
          "</svg>" +
          "<div>" +
          "<h4>" +
          escapeHtml(s.title) +
          "</h4>" +
          "<p>" +
          pct +
          "% · " +
          s.episodeCount +
          " episodes</p>" +
          "</div>" +
          "</div>"
        );
      }).join("");
    }

    renderLeaderboardPanel();
  }

  function renderLeaderboardPanel() {
    var challenge = $("challenge-card");
    if (challenge) {
      var makanCount = Object.keys(state.placeStatus).filter(function (id) {
        var p = D.getMapPinById(id);
        return p && p.filter === "makan";
      }).length;
      var target = D.ACTIVE_CHALLENGE.target;
      var pct = Math.min(100, Math.round((makanCount / target) * 100));
      challenge.innerHTML =
        '<p class="challenge-card__eyebrow">This week</p>' +
        '<h3 class="challenge-card__title">' +
        escapeHtml(D.ACTIVE_CHALLENGE.title) +
        "</h3>" +
        '<p class="challenge-card__desc">' +
        escapeHtml(D.ACTIVE_CHALLENGE.desc) +
        "</p>" +
        '<div class="xp-bar"><span class="xp-bar__fill" style="width:' +
        pct +
        '%"></span></div>' +
        "<p class=\"challenge-card__meta\">" +
        makanCount +
        " / " +
        target +
        " · +" +
        D.ACTIVE_CHALLENGE.xpReward +
        " XP</p>";
    }

    var lb = D.getLeaderboard(state.bonusXp + Object.keys(state.placeStatus).length * 5);
    var people = $("lb-people");
    if (people) {
      people.innerHTML = lb.people
        .map(function (p) {
          return (
            '<li class="lb-row' +
            (p.id === "you" ? " lb-row--you" : "") +
            '"><span class="lb-rank">#' +
            p.rank +
            "</span><span class=\"lb-name\">" +
            escapeHtml(p.name) +
            '</span><span class="lb-xp">' +
            p.xp +
            " XP</span></li>"
          );
        })
        .join("");
    }
    var teams = $("lb-teams");
    if (teams) {
      teams.innerHTML = lb.teams
        .map(function (t) {
          return (
            '<li class="lb-row"><span class="lb-rank">#' +
            t.rank +
            '</span><span class="lb-name">' +
            escapeHtml(t.name) +
            '</span><span class="lb-xp">' +
            t.xp +
            " XP</span></li>"
          );
        })
        .join("");
    }
  }

  function updateOnboardingCta() {
    var n = state.interests.length;
    var btn = els.btnOnboardingDone;
    if (n === 0) {
      btn.disabled = true;
      btn.className = "btn btn--ghost";
      btn.textContent = "Pick at least 1, or skip";
    } else {
      btn.disabled = false;
      btn.className = "btn btn--sun";
      btn.textContent = "Let's go (" + n + ")";
      if (!reduceMotion) {
        btn.classList.remove("btn--bounce");
        void btn.offsetWidth;
        btn.classList.add("btn--bounce");
      }
    }
  }

  function renderOnboardingTiles() {
    els.interestTiles.innerHTML = D.INTEREST_TILES.map(function (tile, idx) {
      var selected = state.interests.indexOf(tile.tag) !== -1;
      var tall = idx % 2 === 0 ? " interest-tile--tall" : " interest-tile--short";
      var tilt = ((idx % 5) - 2) + "deg";
      return (
        '<button type="button" class="interest-tile' +
        tall +
        (selected ? " interest-tile--selected" : "") +
        '" data-tag="' +
        tile.tag +
        '" style="--tilt:' +
        tilt +
        ";background:" +
        tile.coverColor +
        '" aria-pressed="' +
        (selected ? "true" : "false") +
        '">' +
        (selected ? '<span class="interest-tile__check" aria-hidden="true">✓</span>' : "") +
        '<div class="poster" style="background:' +
        tile.coverColor +
        '">' +
        C.makeCover(tile.id, tile.coverColor, tile.motif) +
        "</div>" +
        '<div class="interest-tile__copy">' +
        '<p class="interest-tile__label">' +
        escapeHtml(tile.label) +
        "</p>" +
        '<p class="interest-tile__tagline">' +
        escapeHtml(tile.tagline) +
        "</p>" +
        "</div>" +
        "</button>"
      );
    }).join("");
    updateOnboardingCta();
  }

  function renderSearchResults() {
    var q = state.searchQuery.trim().toLowerCase();
    if (!q) {
      els.searchResults.innerHTML =
        '<p class="search-empty">Type a title to search.</p>';
      return;
    }
    var hits = D.STORIES.filter(function (s) {
      return s.title.toLowerCase().indexOf(q) !== -1;
    });
    if (!hits.length) {
      els.searchResults.innerHTML =
        '<p class="search-empty">No stories match “' +
        escapeHtml(state.searchQuery) +
        '”.</p>';
      return;
    }
    els.searchResults.innerHTML = hits
      .map(function (s) {
        return storyCardHtml(s, "poster--card", 0);
      })
      .join("");
  }

  function renderAll(opts) {
    opts = opts || {};
    renderChips();
    renderHomeFeed(!!opts.animateFeed);
    renderDemoControls();
    var route = parseHash();
    if (route.view === "you") renderYou();
    if (route.view === "series" && !route.id) renderSeriesPage();
  }

  function openSheet(id) {
    var sheet = $(id);
    if (!sheet) return;
    sheet.hidden = false;
    document.body.style.overflow = "hidden";
  }

  function closeSheet(id) {
    var sheet = $(id);
    if (!sheet) return;
    sheet.hidden = true;
    var influencerInfo = $("influencer-info-sheet");
    var addPlace = $("add-place-sheet");
    if (
      $("demo-sheet").hidden &&
      $("feedback-sheet").hidden &&
      $("feedback-log-sheet").hidden &&
      $("share-sheet").hidden &&
      (!influencerInfo || influencerInfo.hidden) &&
      (!addPlace || addPlace.hidden) &&
      els.onboarding.hidden &&
      els.searchOverlay.hidden
    ) {
      document.body.style.overflow = "";
    }
  }

  function showOnboarding(force) {
    if (!force && state.onboardingDone) {
      els.onboarding.hidden = true;
      return;
    }
    renderOnboardingTiles();
    els.onboarding.hidden = false;
    document.body.style.overflow = "hidden";
  }

  function finishOnboarding(skipped) {
    if (skipped) state.interests = [];
    state.onboardingDone = true;
    saveDemoState();
    els.onboarding.hidden = true;
    document.body.style.overflow = "";
    renderAll({ animateFeed: true });
    showToast(skipped ? "Skipped — default feed" : "Feed updated for you");
  }

  function openSearch() {
    els.searchOverlay.hidden = false;
    state.searchQuery = "";
    els.searchInput.value = "";
    renderSearchResults();
    document.body.style.overflow = "hidden";
    setTimeout(function () {
      els.searchInput.focus();
    }, 50);
  }

  function closeSearch() {
    els.searchOverlay.hidden = true;
    document.body.style.overflow = "";
  }

  function getFeedbackLog() {
    return readJson(STORAGE_FEEDBACK, []);
  }

  function saveFeedback() {
    if (!state.feedbackEmoji) {
      showToast("Pick a reaction first");
      return;
    }
    var entry = {
      emoji: state.feedbackEmoji,
      note: els.feedbackNote.value.trim(),
      at: new Date().toISOString(),
      persona: state.persona,
      day: state.day,
      view: parseHash().view,
    };
    var log = getFeedbackLog();
    log.push(entry);
    writeJson(STORAGE_FEEDBACK, log);
    state.feedbackEmoji = null;
    els.feedbackNote.value = "";
    document.querySelectorAll(".emoji-btn").forEach(function (b) {
      b.classList.remove("emoji-btn--active");
    });
    closeSheet("feedback-sheet");
    showToast("Thanks — feedback saved");
  }

  function showFeedbackLog() {
    els.feedbackLogJson.textContent = JSON.stringify(getFeedbackLog(), null, 2);
    closeSheet("demo-sheet");
    openSheet("feedback-log-sheet");
  }

  function copyFeedbackJson() {
    var text = els.feedbackLogJson.textContent;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(
        function () {
          showToast("Copied feedback JSON");
        },
        function () {
          fallbackCopy(text);
        }
      );
    } else {
      fallbackCopy(text);
    }
  }

  function fallbackCopy(text) {
    var ta = document.createElement("textarea");
    ta.value = text;
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand("copy");
      showToast("Copied feedback JSON");
    } catch (e) {
      showToast("Copy failed — select manually");
    }
    document.body.removeChild(ta);
  }

  function bindEvents() {
    document.querySelectorAll(".tab").forEach(function (btn) {
      btn.addEventListener("click", function () {
        navigate(btn.getAttribute("data-tab"));
      });
    });

    els.chips.addEventListener("click", function (e) {
      var chip = e.target.closest("[data-category]");
      if (!chip) return;
      state.category = chip.getAttribute("data-category");
      state.homeFeedPage = 0;
      renderChips();
      renderHomeFeed(false);
    });

    els.btnSearch.addEventListener("click", openSearch);
    els.btnSearchClose.addEventListener("click", closeSearch);
    els.searchInput.addEventListener("input", function () {
      state.searchQuery = els.searchInput.value;
      renderSearchResults();
    });

    document.body.addEventListener("click", function (e) {
      var closeTarget = e.target.closest("[data-close]");
      if (closeTarget) {
        closeSheet(closeTarget.getAttribute("data-close"));
        return;
      }

      var actionEl = e.target.closest("[data-action]");
      if (actionEl) {
        var action = actionEl.getAttribute("data-action");
        if (action === "open-story") {
          closeSearch();
          var storyId =
            actionEl.getAttribute("data-story-id") ||
            (actionEl.closest("[data-story-id]") &&
              actionEl.closest("[data-story-id]").getAttribute("data-story-id"));
          if (storyId) openStory(storyId);
        } else if (action === "open-series") {
          openSeriesDetail(actionEl.getAttribute("data-series-id"));
        } else if (action === "series-list") {
          navigate("series");
        } else if (action === "back-series") {
          var sid = actionEl.getAttribute("data-series-id");
          if (sid) openSeriesDetail(sid);
          else navigate("series");
        } else if (action === "go-map") {
          state.mapMode = "explore";
          navigate("map");
        } else if (action === "go-map-pin") {
          var pinGoto = actionEl.getAttribute("data-pin-id");
          state.mapMode = "explore";
          state.mapIncludeCommunity = true;
          state.mapSelectedPin = pinGoto;
          saveDemoState();
          navigate("map");
          refreshMapPins();
          if (pinGoto) selectMapPin(pinGoto, false);
        } else if (action === "place-status") {
          setPlaceStatus(
            actionEl.getAttribute("data-pin-id"),
            actionEl.getAttribute("data-status") || ""
          );
        } else if (action === "go-star") {
          navigate("star");
        } else if (action === "story-mode") {
          state.storyMode = actionEl.getAttribute("data-mode") || "read";
          if (state.storyMode === "watch") {
            state.watchedOnce = true;
            saveDemoState();
            syncBadges();
          }
          if (state.activeStoryId) renderStory(state.activeStoryId);
        } else if (action === "toggle-save") {
          var saveId = actionEl.getAttribute("data-story-id");
          if (!saveId) return;
          if (state.saved[saveId]) delete state.saved[saveId];
          else state.saved[saveId] = true;
          saveDemoState();
          syncBadges();
          if (state.activeStoryId) renderStory(state.activeStoryId);
          if (parseHash().view === "you") renderYou();
          showToast(state.saved[saveId] ? "Saved" : "Removed from saved");
        } else if (action === "share-story") {
          openShareSheet(actionEl.getAttribute("data-story-id"));
        } else if (action === "go-together-story") {
          openGoTogetherWithStory(actionEl.getAttribute("data-story-id"));
        } else if (action === "influencer-info") {
          openSheet("influencer-info-sheet");
        } else if (action === "select-map-pin") {
          selectMapPin(actionEl.getAttribute("data-pin-id"), false);
        } else if (action === "leave-tip") {
          leaveMapTip(actionEl.getAttribute("data-pin-id"));
        }
      }
    });

    els.btnDemo.addEventListener("click", function () {
      renderDemoControls();
      openSheet("demo-sheet");
    });
    els.btnFeedback.addEventListener("click", function () {
      openSheet("feedback-sheet");
    });

    $("btn-share-shuffle").addEventListener("click", shuffleShareMessage);
    $("btn-share-copy").addEventListener("click", copyShareLink);
    var influencerShareBtn = $("btn-share-influencer");
    if (influencerShareBtn) {
      influencerShareBtn.addEventListener("click", function () {
        openGoTogetherWithStory(shareState.storyId);
      });
    }
    var influencerInfoBtn = $("btn-influencer-info");
    if (influencerInfoBtn) {
      influencerInfoBtn.addEventListener("click", function () {
        openSheet("influencer-info-sheet");
      });
    }
    $("share-message").addEventListener("input", function () {
      if (shareState.mode !== "mymap" && !shareState.storyId) return;
      updateShareActionLinks($("share-message").value);
    });

    var communityCb = $("map-include-community");
    if (communityCb) {
      communityCb.addEventListener("change", function () {
        state.mapIncludeCommunity = !!communityCb.checked;
        state.mapSelectedPin = null;
        saveDemoState();
        syncBadges();
        refreshMapPins();
        showToast(
          state.mapIncludeCommunity
            ? "Community pins on"
            : "Wonderwall pins only"
        );
      });
    }
    document.querySelectorAll("[data-map-mode]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        state.mapMode = btn.getAttribute("data-map-mode") || "explore";
        state.mapSelectedPin = null;
        refreshMapPins();
        focusMapForMode();
      });
    });
    var shareMyMapBtn = $("btn-share-my-map");
    if (shareMyMapBtn) {
      shareMyMapBtn.addEventListener("click", openMyMapShareSheet);
    }
    var shareMyMapProfile = $("btn-share-my-map-profile");
    if (shareMyMapProfile) {
      shareMyMapProfile.addEventListener("click", openMyMapShareSheet);
    }
    var openMyMapBtn = $("btn-open-my-map");
    if (openMyMapBtn) {
      openMyMapBtn.addEventListener("click", openMyMapMode);
    }
    document.querySelectorAll("[data-you-panel]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        state.youPanel = btn.getAttribute("data-you-panel") || "profile";
        renderYou();
      });
    });

    var starStory = $("star-story");
    if (starStory) {
      starStory.addEventListener("change", function () {
        starState.storyId = starStory.value;
        starState.areas = [];
        renderStarStudio();
      });
    }
    var areaNote = $("star-area-note");
    if (areaNote) {
      areaNote.addEventListener("input", function () {
        starState.areaNote = areaNote.value;
        updateStarCreateEnabled();
      });
    }
    var goChips = $("go-area-chips");
    if (goChips) {
      goChips.addEventListener("click", function (e) {
        var chip = e.target.closest("[data-go-area]");
        if (!chip) return;
        toggleGoArea(chip.getAttribute("data-go-area"));
      });
    }
    var selfieInput = $("star-selfie");
    if (selfieInput) {
      selfieInput.addEventListener("change", function (e) {
        onStarSelfie(e.target.files && e.target.files[0]);
      });
    }
    var createBtn = $("btn-star-create");
    if (createBtn) createBtn.addEventListener("click", createStarClip);
    var voiceBtn = $("btn-star-voice");
    if (voiceBtn) voiceBtn.addEventListener("click", playStarVoice);
    var shareClipBtn = $("btn-star-share");
    if (shareClipBtn) shareClipBtn.addEventListener("click", shareStarClip);
    var visitBtn = $("btn-star-visit");
    if (visitBtn) visitBtn.addEventListener("click", simulateFriendVisit);
    var resetBtn = $("btn-star-reset");
    if (resetBtn) resetBtn.addEventListener("click", resetStarStudio);

    var nextHome = $("btn-home-next");
    if (nextHome) {
      nextHome.addEventListener("click", function () {
        var stories = filterByCategory(getOrderedStories());
        var pages = Math.ceil(stories.length / HOME_FEED_PAGE_SIZE) || 1;
        if (nextHome.dataset.wrap === "1") state.homeFeedPage = 0;
        else state.homeFeedPage = (state.homeFeedPage + 1) % pages;
        renderHomeFeed(true);
        window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
      });
    }

    var igBtn = $("btn-map-ig-pin");
    if (igBtn) igBtn.addEventListener("click", contributeIgPin);
    var exportGmapsBtn = $("btn-map-gmaps-export");
    if (exportGmapsBtn) exportGmapsBtn.addEventListener("click", exportPlacesToGmaps);
    var addPinBtn = $("btn-add-pin");
    if (addPinBtn) {
      addPinBtn.addEventListener("click", function () {
        openAddPlaceSheet();
      });
    }
    var mapAddFab = $("btn-map-add-place");
    if (mapAddFab) {
      mapAddFab.addEventListener("click", openAddPlaceSheet);
    }
    var addPlaceSave = $("btn-add-place-save");
    if (addPlaceSave) addPlaceSave.addEventListener("click", saveAddedPlace);
    var addPlaceStatus = $("add-place-status");
    if (addPlaceStatus) {
      addPlaceStatus.addEventListener("click", function (e) {
        var btn = e.target.closest("[data-add-status]");
        if (!btn) return;
        state.addPlaceStatus = btn.getAttribute("data-add-status") || "want";
        document.querySelectorAll("[data-add-status]").forEach(function (b) {
          b.classList.toggle(
            "segmented__btn--active",
            b === btn
          );
        });
      });
    }

    var filterAll = $("btn-map-filter-all");
    if (filterAll) {
      filterAll.addEventListener("click", function () {
        state.mapFilters = [];
        state.mapSelectedPin = null;
        saveDemoState();
        setMapFilterPopOpen(false);
        refreshMapPins();
      });
    }
    var filterOpen = $("btn-map-filter-open");
    if (filterOpen) {
      filterOpen.addEventListener("click", function () {
        var pop = $("map-filter-pop");
        setMapFilterPopOpen(!!(pop && pop.hidden));
        renderMapChips();
      });
    }
    var filterApply = $("btn-map-filter-apply");
    if (filterApply) filterApply.addEventListener("click", applyMapFiltersFromChecks);
    var filterClear = $("btn-map-filter-clear");
    if (filterClear) {
      filterClear.addEventListener("click", function () {
        document.querySelectorAll("[data-map-filter-opt]").forEach(function (input) {
          input.checked = false;
        });
      });
    }

    document.querySelectorAll("[data-gmaps-mode]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        state.gmapsMode = btn.getAttribute("data-gmaps-mode") || "import";
        updateGmapsPanels();
      });
    });
    updateGmapsPanels();

    var igShare = $("btn-share-instagram");
    if (igShare) {
      igShare.addEventListener("click", function () {
        copyShareForApp("Instagram");
      });
    }
    var ttShare = $("btn-share-tiktok");
    if (ttShare) {
      ttShare.addEventListener("click", function () {
        copyShareForApp("TikTok");
      });
    }

    $("demo-time").addEventListener("click", function (e) {
      var btn = e.target.closest("[data-day]");
      if (!btn) return;
      state.day = Number(btn.getAttribute("data-day"));
      saveDemoState();
      renderDemoControls();
      renderHomeFeed(true);
      if (parseHash().view === "you") renderYou();
      if (parseHash().view === "series") {
        if (state.activeSeriesId) renderSeriesDetail(state.activeSeriesId);
        else renderSeriesPage();
      }
      if (parseHash().view === "map") refreshMapPins();
      showToast("Feed: Day " + state.day);
    });

    els.demoPersona.addEventListener("click", function (e) {
      var btn = e.target.closest("[data-persona]");
      if (!btn) return;
      state.persona = btn.getAttribute("data-persona");
      saveDemoState();
      renderDemoControls();
      renderHomeFeed(true);
      if (parseHash().view === "you") renderYou();
      if (parseHash().view === "map") refreshMapPins();
      showToast("Persona updated");
    });

    els.btnDemoReset.addEventListener("click", resetDemo);
    els.btnYouReset.addEventListener("click", resetDemo);
    els.btnFeedbackLog.addEventListener("click", showFeedbackLog);
    els.btnCopyFeedback.addEventListener("click", copyFeedbackJson);
    els.btnFeedbackSubmit.addEventListener("click", saveFeedback);

    $("feedback-emoji").addEventListener("click", function (e) {
      var btn = e.target.closest("[data-emoji]");
      if (!btn) return;
      state.feedbackEmoji = btn.getAttribute("data-emoji");
      document.querySelectorAll(".emoji-btn").forEach(function (b) {
        b.classList.toggle(
          "emoji-btn--active",
          b.getAttribute("data-emoji") === state.feedbackEmoji
        );
      });
    });

    els.interestTiles.addEventListener("click", function (e) {
      var tile = e.target.closest("[data-tag]");
      if (!tile) return;
      var tag = tile.getAttribute("data-tag");
      var idx = state.interests.indexOf(tag);
      if (idx === -1) state.interests.push(tag);
      else state.interests.splice(idx, 1);
      renderOnboardingTiles();
    });

    els.btnOnboardingSkip.addEventListener("click", function () {
      finishOnboarding(true);
    });
    els.btnOnboardingDone.addEventListener("click", function () {
      if (state.interests.length) finishOnboarding(false);
    });

    window.addEventListener("hashchange", function () {
      applyRoute();
    });
  }

  function cacheEls() {
    els = {
      chips: $("category-chips"),
      greeting: $("home-greeting"),
      hero: $("home-hero"),
      feed: $("home-feed"),
      teasers: null,
      btnSearch: $("btn-search"),
      btnSearchClose: $("btn-search-close"),
      searchOverlay: $("search-overlay"),
      searchInput: $("search-input"),
      searchResults: $("search-results"),
      btnDemo: $("btn-demo"),
      btnFeedback: $("btn-feedback"),
      demoPersona: $("demo-persona"),
      demoBars: $("demo-interest-bars"),
      btnDemoReset: $("btn-demo-reset"),
      btnFeedbackLog: $("btn-feedback-log"),
      feedbackNote: $("feedback-note"),
      btnFeedbackSubmit: $("btn-feedback-submit"),
      feedbackLogJson: $("feedback-log-json"),
      btnCopyFeedback: $("btn-copy-feedback"),
      onboarding: $("onboarding"),
      interestTiles: $("interest-tiles"),
      btnOnboardingSkip: $("btn-onboarding-skip"),
      btnOnboardingDone: $("btn-onboarding-done"),
      youPersonaLabel: $("you-persona-label"),
      youBars: $("you-interest-bars"),
      youSeries: $("you-series-progress"),
      btnYouReset: $("btn-you-reset"),
      toast: $("toast"),
    };
  }

  function init() {
    cacheEls();
    loadDemoState();
    bootstrapMyMapSeeds();
    bindEvents();
    applyRoute();
    renderAll({ animateFeed: false });
    showOnboarding(false);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
