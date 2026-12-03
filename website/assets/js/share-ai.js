/*! ASCIITermDraw-Bench Share + Ask Your AI — sticky right rail (SmolHub / NeatRL pattern). */
(function (global) {
  'use strict';

  var CFG = {
  "siteLabel": "ASCIITermDraw-Bench",
  "siteUrl": "https://yuvrajsingh-mist.github.io/ASCIITermDraw-Benchmark/",
  "contentMax": 860,
  "navHeight": 56,
  "endSelector": "footer",
  "scrapeSelector": "main, body",
  "mdName": "asciitermdraw-bench.md",
  "shareText": "ASCIITermDraw-Bench \u2014 80-task benchmark for LLM/VLM ASCII diagram generation & editing\n{url}",
  "askPrompt": "Read {url} \u2014 ASCIITermDraw-Bench is an 80-task benchmark evaluating how well LLMs and VLMs generate and edit structured ASCII diagrams (box layouts, network topology, software architecture, and image-conditioned diagram editing), scored via Playwright PNG renders and multimodal DeepEval judging. Page title: \"{title}\". Explain what the benchmark measures, how scoring works, and how to read the leaderboard. I'll ask follow-ups after that."
};

  var RAIL_QUERY = '(min-width: ' + (CFG.contentMax + 560) + 'px)';
  var SITE_LABEL = CFG.siteLabel;
  var active = null;
  var styleInjected = false;

  var SVG = {
    linkedin: '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="currentColor" d="M4.98 3.5C4.98 4.88 3.88 6 2.5 6S0 4.88 0 3.5 1.12 1 2.5 1s2.48 1.12 2.48 2.5zM.5 8.5h4V23h-4V8.5zM8.5 8.5h3.84v1.98h.06c.53-1.01 1.84-2.08 3.79-2.08 4.05 0 4.8 2.67 4.8 6.14V23h-4v-6.66c0-1.59-.03-3.63-2.21-3.63-2.21 0-2.55 1.73-2.55 3.51V23h-4V8.5z"/></svg>',
    x: '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="currentColor" d="M18.244 2H21.5l-7.5 8.57L22.5 22h-6.57l-5.14-6.71L5.2 22H1.94l8.03-9.17L1.5 2h6.73l4.64 6.13L18.244 2zm-1.15 18h1.82L7.01 3.94H5.06L17.094 20z"/></svg>',
    link: '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" d="M10 13a5 5 0 0 0 7.07 0l2.12-2.12a5 5 0 1 0-7.07-7.07L11 5M14 11a5 5 0 0 0-7.07 0L4.81 13.12a5 5 0 0 0 7.07 7.07L13 19"/></svg>',
    gemini: '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><defs><linearGradient id="psai-gemini-at" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="#1C7EEB"/><stop offset="45%" stop-color="#9B72CB"/><stop offset="100%" stop-color="#D96570"/></linearGradient></defs><path fill="url(#psai-gemini-at)" d="M11.04 19.32Q12 21.51 12 24q0-2.49.93-4.68.96-2.19 2.58-3.81t3.81-2.55Q21.51 12 24 12q-2.49 0-4.68-.93a12.3 12.3 0 0 1-3.81-2.58 12.3 12.3 0 0 1-2.58-3.81Q12 2.49 12 0q0 2.49-.96 4.68-.93 2.19-2.55 3.81a12.3 12.3 0 0 1-3.81 2.58Q2.49 12 0 12q2.49 0 4.68.96 2.19.93 3.81 2.55t2.55 3.81"/></svg>',
    claude: '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="#D97757" d="m4.7144 15.9555 4.7174-2.6471.079-.2307-.079-.1275h-.2307l-.7893-.0486-2.6956-.0729-2.3375-.0971-2.2646-.1214-.5707-.1215-.5343-.7042.0546-.3522.4797-.3218.686.0608 1.5179.1032 2.2767.1578 1.6514.0972 2.4468.255h.3886l.0546-.1579-.1336-.0971-.1032-.0972L6.973 9.8356l-2.55-1.6879-1.3356-.9714-.7225-.4918-.3643-.4614-.1578-1.0078.6557-.7225.8803.0607.2246.0607.8925.686 1.9064 1.4754 2.4893 1.8336.3643.3035.1457-.1032.0182-.0728-.164-.2733-1.3539-2.4467-1.445-2.4893-.6435-1.032-.17-.6194c-.0607-.255-.1032-.4674-.1032-.7285L6.287.1335 6.6997 0l.9957.1336.419.3642.6192 1.4147 1.0018 2.2282 1.5543 3.0296.4553.8985.2429.8318.091.255h.1579v-.1457l.1275-1.706.2368-2.0947.2307-2.6957.0789-.7589.3764-.9107.7468-.4918.5828.2793.4797.686-.0668.4433-.2853 1.8517-.5586 2.9021-.3643 1.9429h.2125l.2429-.2429.9835-1.3053 1.6514-2.0643.7286-.8196.85-.9046.5464-.4311h1.0321l.759 1.1293-.34 1.1657-1.0625 1.3478-.8804 1.1414-1.2628 1.7-.7893 1.36.0729.1093.1882-.0183 2.8535-.607 1.5421-.2794 1.8396-.3157.8318.3886.091.3946-.3278.8075-1.967.4857-2.3072.4614-3.4364.8136-.0425.0304.0486.0607 1.5482.1457.6618.0364h1.621l3.0175.2247.7892.522.4736.6376-.079.4857-1.2142.6193-1.6393-.3886-3.825-.9107-1.3113-.3279h-.1822v.1093l1.0929 1.0686 2.0035 1.8092 2.5075 2.3314.1275.5768-.3218.4554-.34-.0486-2.2039-1.6575-.85-.7468-1.9246-1.621h-.1275v.17l.4432.6496 2.3436 3.5214.1214 1.0807-.17.3521-.6071.2125-.6679-.1214-1.3721-1.9246L14.38 17.959l-1.1414-1.9428-.1397.079-.674 7.2552-.3156.3703-.7286.2793-.6071-.4614-.3218-.7468.3218-1.4753.3886-1.9246.3157-1.53.2853-1.9004.17-.6314-.0121-.0425-.1397.0182-1.4328 1.9672-2.1796 2.9446-1.7243 1.8456-.4128.164-.7164-.3704.0667-.6618.4008-.5889 2.386-3.0357 1.4389-1.882.929-1.0868-.0062-.1579h-.0546l-6.3385 4.1164-1.1293.1457-.4857-.4554.0608-.7467.2307-.2429 1.9064-1.3114Z"/></svg>',
    openai: '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="currentColor" d="M22.2819 9.8211a5.9847 5.9847 0 0 0-.5157-4.9108 6.0462 6.0462 0 0 0-6.5098-2.9A6.0651 6.0651 0 0 0 4.9807 4.1818a5.9847 5.9847 0 0 0-3.9977 2.9 6.0462 6.0462 0 0 0 .7427 7.0966 5.98 5.98 0 0 0 .511 4.9107 6.051 6.051 0 0 0 6.5146 2.9001A5.9847 5.9847 0 0 0 13.2599 24a6.0557 6.0557 0 0 0 5.7718-4.2058 5.9894 5.9894 0 0 0 3.9977-2.9001 6.0557 6.0557 0 0 0-.7475-7.0729zm-9.022 12.6081a4.4755 4.4755 0 0 1-2.8764-1.0408l.1419-.0804 4.7783-2.7582a.7948.7948 0 0 0 .3927-.6813v-6.7369l2.02 1.1686a.071.071 0 0 1 .038.052v5.5826a4.504 4.504 0 0 1-4.4945 4.4944zm-9.6607-4.1254a4.4708 4.4708 0 0 1-.5346-3.0137l.142.0852 4.783 2.7582a.7712.7712 0 0 0 .7806 0l5.8428-3.3685v2.3324a.0804.0804 0 0 1-.0332.0615L9.74 19.9502a4.4992 4.4992 0 0 1-6.1408-1.6464zM2.3408 7.8956a4.485 4.485 0 0 1 2.3655-1.9728V11.6a.7664.7664 0 0 0 .3879.6765l5.8144 3.3543-2.0201 1.1685a.0757.0757 0 0 1-.071 0l-4.8303-2.7865A4.504 4.504 0 0 1 2.3408 7.872zm16.5963 3.8558L13.1038 8.364 15.1192 7.2a.0757.0757 0 0 1 .071 0l4.8303 2.7913a4.4944 4.4944 0 0 1-.6765 8.1042v-5.6772a.79.79 0 0 0-.407-.667zm2.0107-3.0231l-.142-.0852-4.7735-2.7818a.7759.7759 0 0 0-.7854 0L9.409 9.2297V6.8974a.0662.0662 0 0 1 .0284-.0615l4.8303-2.7866a4.4992 4.4992 0 0 1 6.6802 4.66zM8.3065 12.863l-2.02-1.1638a.0804.0804 0 0 1-.038-.0567V6.0742a4.4992 4.4992 0 0 1 7.3757-3.4537l-.142.0805L8.704 5.459a.7948.7948 0 0 0-.3927.6813zm1.0976-2.3654l2.602-1.4998 2.6069 1.4998v2.9994l-2.5974 1.4997-2.6067-1.4997Z"/></svg>',
    md: '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><rect x="3.2" y="3.2" width="17.6" height="17.6" rx="2.2" fill="none" stroke="currentColor" stroke-width="1.55"/><path fill="currentColor" d="M8.15 8.35h1.7l1.55 3.85 1.55-3.85h1.7v7.3h-1.4v-4.55l-1.55 3.85h-.6l-1.55-3.85v4.55H8.15V8.35zm8.2 0h1.25l1.85 3.2V8.35H21v7.3h-1.3l-1.95-3.35v3.35h-1.4V8.35z"/></svg>'
  };

  function enc(s) {
    return encodeURIComponent(String(s || ''));
  }

  function injectStyles() {
    if (styleInjected) return;
    styleInjected = true;
    var css = '' +
      '.post-share-ai{margin:2.2rem 0 0.4rem;padding:1.4rem 0 0;border-top:1px solid rgba(138,115,85,.18);font-family:"Crimson Pro",Georgia,serif;color:#2c2c2c}' +
      '.post-share-ai__block+.post-share-ai__block{margin-top:1.1rem;padding-top:1.1rem;border-top:1px solid rgba(138,115,85,.12)}' +
      '.post-share-ai__label{margin:0 0 .65rem;font-family:"Crimson Pro",Georgia,serif;font-size:.68rem;font-weight:500;letter-spacing:.18em;text-transform:uppercase;color:#9a9a9a}' +
      '.post-share-ai__row{display:flex;flex-direction:row;flex-wrap:wrap;gap:.55rem;align-items:center}' +
      '.post-share-ai__btn{appearance:none;-webkit-appearance:none;position:relative;display:inline-flex;align-items:center;justify-content:center;width:2.45rem;height:2.45rem;padding:0;border-radius:999px;border:1.5px solid #8a7355;box-shadow:inset 0 0 0 1px rgba(138,115,85,.18);background:#faf8f5;color:#8a7355;cursor:pointer;text-decoration:none;transition:background .18s ease,transform .18s ease,border-color .18s ease,box-shadow .18s ease}' +
      '.post-share-ai__btn[data-tip]::after{content:attr(data-tip);position:absolute;left:50%;bottom:calc(100% + 8px);transform:translateX(-50%) translateY(4px);width:max-content;max-width:11.5rem;padding:.35rem .55rem;border-radius:3px;background:#2c2c2c;color:#faf8f5;font-family:"Crimson Pro",Georgia,serif;font-size:.72rem;font-style:italic;font-weight:400;line-height:1.25;text-align:center;white-space:normal;opacity:0;pointer-events:none;transition:opacity .15s ease,transform .15s ease;z-index:5}' +
      '.post-share-ai__btn[data-tip]:hover::after,.post-share-ai__btn[data-tip]:focus-visible::after{opacity:1;transform:translateX(-50%) translateY(0)}' +
      '.post-share-ai__btn svg{width:1.12rem;height:1.12rem;display:block}' +
      '.post-share-ai__btn--gemini svg,.post-share-ai__btn--claude svg,.post-share-ai__btn--chatgpt svg{width:1.2rem;height:1.2rem}' +
      '.post-share-ai__btn:hover,.post-share-ai__btn:focus-visible{background:rgba(138,115,85,.08);border-color:#a99478;outline:none;transform:translateY(-1px);box-shadow:inset 0 0 0 1px rgba(138,115,85,.28)}' +
      '.post-share-ai__toast{margin-top:.7rem;font-family:"Crimson Pro",Georgia,serif;font-size:.82rem;font-style:italic;color:#8a7355}' +
      '.post-share-ai__toast[hidden]{display:none}' +
      '.post-share-ai--rail{position:fixed!important;top:calc(' + CFG.navHeight + 'px + 2.4rem)!important;right:max(12px,calc((100vw - ' + CFG.contentMax + 'px) / 2 - 280px))!important;left:auto!important;bottom:auto!important;z-index:55!important;width:min(240px,calc((100vw - ' + CFG.contentMax + 'px) / 2 - 40px))!important;max-width:240px!important;margin:0!important;padding:0!important;border:none!important;background:transparent!important;box-shadow:none!important;transition:opacity .28s ease,transform .28s ease}' +
      '.post-share-ai--rail.is-out{opacity:0;transform:translateY(8px);pointer-events:none}' +
      '.post-share-ai--rail .post-share-ai__block+.post-share-ai__block{margin-top:.9rem;padding-top:.9rem}' +
      '.post-share-ai--rail .post-share-ai__label{margin:0 0 .5rem;font-size:.62rem}' +
      '.post-share-ai--rail .post-share-ai__row{flex-wrap:nowrap;gap:.48rem}' +
      '.post-share-ai--rail .post-share-ai__btn{width:2.25rem;height:2.25rem;flex:none}' +
      '.post-share-ai--rail .post-share-ai__toast{margin-top:.5rem;font-size:.76rem}' +
      '.post-share-ai--inline{max-width:' + CFG.contentMax + 'px;margin-left:auto;margin-right:auto;padding-left:1.4rem;padding-right:1.4rem;box-sizing:border-box}' +
      '@media (max-width:720px){.post-share-ai__btn[data-tip]::after{display:none}}';
    var el = document.createElement('style');
    el.setAttribute('data-share-ai', SITE_LABEL);
    el.textContent = css;
    document.head.appendChild(el);
  }

  function askPrompt(title, url) {
    if (typeof CFG.askPrompt === 'function') return CFG.askPrompt(title, url);
    return CFG.askPrompt
      .replace(/\{title\}/g, title || SITE_LABEL)
      .replace(/\{url\}/g, url || CFG.siteUrl);
  }

  function shareText(title, url) {
    var base = CFG.shareText || (SITE_LABEL + '\n');
    return base.replace(/\{title\}/g, title || SITE_LABEL).replace(/\{url\}/g, url || CFG.siteUrl);
  }

  function buildHtml(opts) {
    var title = opts.title || document.title || SITE_LABEL;
    var url = opts.url || (global.location && global.location.href) || CFG.siteUrl;
    var prompt = askPrompt(title, url);
    var q = enc(prompt);
    var tweet = shareText(title, url);
    if (tweet.indexOf(url) === -1) tweet = tweet.replace(/\s+$/, '') + '\n' + url;
    var xUrl = 'https://twitter.com/intent/tweet?text=' + enc(tweet);
    var liUrl = 'https://www.linkedin.com/sharing/share-offsite/?url=' + enc(url);
    var chatgpt = 'https://chatgpt.com/?q=' + q;
    var claude = 'https://claude.ai/new?q=' + q;
    var gemini = 'https://www.google.com/search?udm=50&q=' + q;
    var mdName = opts.mdName || CFG.mdName || 'page.md';

    return '' +
      '<section class="post-share-ai" aria-label="Share and ask AI"' +
      ' data-share-url="' + url.replace(/"/g, '&quot;') + '"' +
      ' data-ask-prompt="' + prompt.replace(/&/g, '&amp;').replace(/"/g, '&quot;') + '"' +
      ' data-md-name="' + mdName.replace(/"/g, '&quot;') + '">' +
      '<div class="post-share-ai__block">' +
        '<h4 class="post-share-ai__label">Share</h4>' +
        '<div class="post-share-ai__row" role="list">' +
          '<a class="post-share-ai__btn" role="listitem" href="' + liUrl + '" target="_blank" rel="noopener noreferrer" data-tip="Share on LinkedIn" aria-label="Share on LinkedIn">' + SVG.linkedin + '</a>' +
          '<a class="post-share-ai__btn" role="listitem" href="' + xUrl + '" target="_blank" rel="noopener noreferrer" data-tip="Share on X" aria-label="Share on X">' + SVG.x + '</a>' +
          '<button type="button" class="post-share-ai__btn" data-action="copy-link" data-tip="Copy page link" aria-label="Copy page link">' + SVG.link + '</button>' +
        '</div>' +
      '</div>' +
      '<div class="post-share-ai__block">' +
        '<h4 class="post-share-ai__label">Ask your AI</h4>' +
        '<div class="post-share-ai__row" role="list">' +
          '<a class="post-share-ai__btn post-share-ai__btn--gemini" role="listitem" data-action="ask-ai" data-provider="Gemini" href="' + gemini + '" target="_blank" rel="noopener noreferrer" data-tip="Open in Gemini with a short prompt" aria-label="Open in Gemini with a short prompt">' + SVG.gemini + '</a>' +
          '<a class="post-share-ai__btn post-share-ai__btn--claude" role="listitem" data-action="ask-ai" data-provider="Claude" href="' + claude + '" target="_blank" rel="noopener noreferrer" data-tip="Open in Claude with a short prompt" aria-label="Open in Claude with a short prompt">' + SVG.claude + '</a>' +
          '<a class="post-share-ai__btn post-share-ai__btn--chatgpt" role="listitem" data-action="ask-ai" data-provider="ChatGPT" href="' + chatgpt + '" target="_blank" rel="noopener noreferrer" data-tip="Open in ChatGPT with a short prompt" aria-label="Open in ChatGPT with a short prompt">' + SVG.openai + '</a>' +
          '<button type="button" class="post-share-ai__btn post-share-ai__btn--md" data-action="copy-md" data-tip="Copy this page as Markdown" aria-label="Copy this page as Markdown">' + SVG.md + '</button>' +
        '</div>' +
      '</div>' +
      '<div class="post-share-ai__toast" role="status" aria-live="polite" hidden></div>' +
      '</section>';
  }

  function copyText(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      return navigator.clipboard.writeText(text);
    }
    return new Promise(function (resolve, reject) {
      var ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.left = '-9999px';
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand('copy'); resolve(); }
      catch (err) { reject(err); }
      finally { document.body.removeChild(ta); }
    });
  }

  function destroy() {
    if (!active) return;
    var root = active.root;
    if (active.onScroll) global.removeEventListener('scroll', active.onScroll);
    if (active.onResize) global.removeEventListener('resize', active.onResize);
    if (active.mq) {
      if (active.mq.removeEventListener) active.mq.removeEventListener('change', active.onResize);
      else if (active.mq.removeListener) active.mq.removeListener(active.onResize);
    }
    if (root && root.parentNode) root.parentNode.removeChild(root);
    active = null;
  }

  function attach(opts) {
    opts = opts || {};
    destroy();
    injectStyles();

    var host = opts.host;
    if (!host) return null;

    var wrap = document.createElement('div');
    wrap.innerHTML = buildHtml(opts);
    var root = wrap.firstChild;
    host.appendChild(root);

    var shareUrl = root.getAttribute('data-share-url') || global.location.href;
    var prompt = root.getAttribute('data-ask-prompt') || '';
    var mdName = root.getAttribute('data-md-name') || 'page.md';
    var markdown = opts.markdown || '';
    var toast = root.querySelector('.post-share-ai__toast');
    var toastTimer = null;
    var homeParent = root.parentNode;
    var homeNext = root.nextSibling;
    var mq = global.matchMedia ? global.matchMedia(RAIL_QUERY) : null;
    var endSelector = CFG.endSelector || 'footer';

    function showToast(message) {
      if (!toast) return;
      toast.hidden = false;
      toast.textContent = message;
      if (toastTimer) clearTimeout(toastTimer);
      toastTimer = setTimeout(function () {
        toast.hidden = true;
        toast.textContent = '';
      }, 3200);
    }

    function placeRail(on) {
      if (on) {
        if (!root.classList.contains('post-share-ai--rail')) {
          root.classList.remove('post-share-ai--inline');
          root.classList.add('post-share-ai--rail');
          document.body.appendChild(root);
        }
      } else if (root.classList.contains('post-share-ai--rail')) {
        root.classList.remove('post-share-ai--rail', 'is-out');
        root.classList.add('post-share-ai--inline');
        if (homeParent) homeParent.insertBefore(root, homeNext);
      } else {
        root.classList.add('post-share-ai--inline');
      }
    }

    function syncOut() {
      if (!(mq && mq.matches)) return;
      var endEl = document.querySelector(endSelector);
      var rect = endEl ? endEl.getBoundingClientRect() : null;
      var ended = !!(rect && rect.top < global.innerHeight * 0.55);
      root.classList.toggle('is-out', ended);
    }

    function onScrollOrResize() {
      placeRail(!!(mq && mq.matches));
      syncOut();
    }

    placeRail(!!(mq && mq.matches));
    syncOut();
    global.addEventListener('scroll', syncOut, { passive: true });
    global.addEventListener('resize', onScrollOrResize, { passive: true });
    if (mq && mq.addEventListener) mq.addEventListener('change', onScrollOrResize);
    else if (mq && mq.addListener) mq.addListener(onScrollOrResize);

    root.addEventListener('click', function (event) {
      var btn = event.target.closest('[data-action]');
      if (!btn || !root.contains(btn)) return;
      var action = btn.getAttribute('data-action');

      if (action === 'copy-link') {
        event.preventDefault();
        copyText(shareUrl)
          .then(function () { showToast('Link copied'); })
          .catch(function () { showToast('Could not copy link'); });
        return;
      }

      if (action === 'ask-ai') {
        var provider = btn.getAttribute('data-provider') || 'the chat';
        if (prompt) {
          copyText(prompt).then(function () {
            showToast('Question copied. Paste in ' + provider + ': Ctrl+V, or ⌘V on a Mac.');
          }).catch(function () {});
        }
        return;
      }

      if (action === 'copy-md') {
        event.preventDefault();
        var src = markdown;
        if (!src) {
          var scrape = document.querySelector(CFG.scrapeSelector || 'main') || document.body;
          var h1 = scrape.querySelector('h1');
          var heading = h1 ? h1.textContent.trim() : document.title;
          var body = (scrape.innerText || '').replace(/\n{3,}/g, '\n\n').trim();
          src = '# ' + heading + '\n\nSource: ' + shareUrl + '\n\n' + body;
        }
        btn.disabled = true;
        copyText(src)
          .then(function () {
            showToast(markdown ? ('Markdown copied (' + mdName + ')') : 'Markdown copied from page');
          })
          .catch(function () { showToast('Could not copy Markdown'); })
          .then(function () { btn.disabled = false; });
      }
    });

    active = {
      root: root,
      mq: mq,
      onScroll: syncOut,
      onResize: onScrollOrResize
    };
    return root;
  }

  function autoMount() {
    if (document.querySelector('.post-share-ai')) return;
    var host = document.createElement('div');
    host.id = 'share-ai-host';
    var footer = document.querySelector(CFG.endSelector || 'footer');
    if (footer && footer.parentNode) {
      footer.parentNode.insertBefore(host, footer);
    } else {
      document.body.appendChild(host);
    }
    attach({
      host: host,
      title: CFG.pageTitle || document.title || SITE_LABEL,
      url: CFG.canonicalUrl || (document.querySelector('link[rel="canonical"]') && document.querySelector('link[rel="canonical"]').href) || (global.location && global.location.href) || CFG.siteUrl,
      mdName: CFG.mdName
    });
  }

  global.ShareAI = { attach: attach, destroy: destroy, config: CFG };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', autoMount);
  } else {
    autoMount();
  }
})(typeof window !== 'undefined' ? window : this);
