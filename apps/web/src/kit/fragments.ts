/**
 * Taste-kit UI fragments (apps/web/public/assets/ui/<name>/fragment.html), rewritten with INX content.
 * Rendered as static HTML so the kit's ui.js can animate them without React touching the DOM.
 * Content rule: these are interface illustrations of INX deliverables. The only figures that are claims
 * (the stat) come from a documented case study on the current site.
 */

const tick = `<svg viewBox="0 0 16 16"><path d="m4.5 8.2 2.3 2.3 4.7-5"/></svg>`;

/** Phase 1, Discovery: what discovery covers before any design work. */
export const DISCOVERY_CHECKLIST = `
<div class="ui ui-panel ui-checks" data-ui="checklist">
  <div class="ui-checks__head">
    <div class="ui-title">Discovery</div>
    <span class="ui-spacer"></span>
    <div class="ui-meta" data-checks-count>2 of 5</div>
  </div>
  <div class="ui-checks__bar"><i data-checks-bar style="--k:0.4"></i></div>
  <ul class="ui-checks__list">
    <li class="ui-check is-done"><span class="ui-check__box">${tick}</span><span class="ui-check__label">Stakeholder interviews</span></li>
    <li class="ui-check is-done"><span class="ui-check__box">${tick}</span><span class="ui-check__label">Current systems mapped</span></li>
    <li class="ui-check"><span class="ui-check__box">${tick}</span><span class="ui-check__label">Constraints and risks logged</span></li>
    <li class="ui-check"><span class="ui-check__box">${tick}</span><span class="ui-check__label">Success measures agreed</span></li>
    <li class="ui-check"><span class="ui-check__box">${tick}</span><span class="ui-check__label">Discovery brief signed off</span></li>
  </ul>
</div>`;

/** Architecture Sprint: the architecture document, with a risk flagged from the register. */
export const SPRINT_DOC = `
<div class="ui ui-doc" data-ui="doc">
  <article class="ui-doc__page">
    <div class="ui-doc__label">Architecture document, version 1</div>
    <div class="ui-doc__title">4. Data and integration</div>
    <div class="ui-doc__text">Orders, stock and customer records reach every channel through <mark class="ui-doc__mark is-on">one API layer</mark>, never directly from the ERP.</div>
    <div class="ui-doc__text">Stock moves from a nightly export to <mark class="ui-doc__mark" data-kind="Decision" data-msg="Event stream chosen over polling; see the stack decision record." data-where="Stack decision record, entry 3">change events within a minute</mark>.</div>
    <div class="ui-doc__text">The proof of concept covers the riskiest part first: the two-way sync with the ERP.</div>
    <div class="ui-doc__title">5. Delivery estimate</div>
    <div class="ui-doc__text">Delivery runs in staged releases, each with its own acceptance tests and a rollback plan.</div>
    <div class="ui-doc__text">The estimate holds while the scope in section 2 holds; changes go through the decision record.</div>
  </article>
  <aside class="ui-doc__note ui-panel is-on" aria-live="polite">
    <div class="ui-doc__kind"><span class="ui-doc__dot"></span><span data-doc-kind>Risk</span></div>
    <div class="ui-doc__msg" data-doc-msg>The ERP vendor limits API calls per hour.</div>
    <div class="ui-doc__where" data-doc-where>Risk register, item 4</div>
  </aside>
</div>`;
/** Phase 2, Architecture: tenant isolation decided in the database, not in application code. */
export const ARCHITECTURE_CODE = `
<div class="ui ui-panel ui-code" data-ui="code">
  <div class="ui-code__tabs">
    <span class="ui-code__tab is-on"><i class="ui-code__lang">SQL</i>tenancy.sql</span>
    <span class="ui-code__tab"><i class="ui-code__lang">MD</i>adr-004.md</span>
    <span class="ui-spacer"></span>
    <span class="ui-chip ui-chip--plain ui-code__chip" data-code-chip>ADR 004</span>
  </div>
  <pre class="ui-code__pre"><code><span class="ui-code__ln" data-n="1"><span class="c">-- every row belongs to one tenant</span></span>
<span class="ui-code__ln" data-n="2"><span class="k">alter table</span> orders <span class="k">enable row level security</span>;</span>
<span class="ui-code__ln" data-n="3"></span>
<span class="ui-code__ln is-mark" data-n="4" data-note="Isolation lives in the database.">  <span class="k">create policy</span> <span class="f">tenant_isolation</span> <span class="k">on</span> orders</span>
<span class="ui-code__ln" data-n="5">    <span class="k">using</span> (tenant_id = <span class="f">current_setting</span>(<span class="s">'app.tenant'</span>)::uuid);</span>
<span class="ui-code__ln" data-n="6"></span>
<span class="ui-code__ln" data-n="7" data-note="Reports read from a replica.">  <span class="k">create index</span> orders_tenant_idx <span class="k">on</span> orders (tenant_id, created_at);</span></code></pre>
  <div class="ui-code__hint" data-code-hint><span class="ui-dot"></span><span data-code-text>Decision: isolate tenants with row-level security.</span></div>
</div>`;

/** Phase 3, Engineering: peer review on every change. */
export const ENGINEERING_DIFF = `
<div class="ui ui-panel ui-diff" data-ui="diff-review">
  <div class="ui-diff__head">
    <svg class="ui-icon ui-diff__fold" viewBox="0 0 16 16" aria-hidden="true"><path d="m4.5 6.25 3.5 3.5 3.5-3.5"/></svg>
    <span class="ui-diff__tool" aria-hidden="true"><img src="/assets/icons/tech/typescript.svg" alt=""></span>
    <span class="ui-diff__repo">platform/api</span><i class="ui-diff__slash" aria-hidden="true">/</i>
    <span class="ui-diff__path"><span class="ui-diff__dir">services/dispatch/</span><b>assign.ts</b></span>
    <span class="ui-spacer"></span>
    <span class="ui-diff__stat"><b class="is-add"><span class="ui-diff__was">+3</span><span class="ui-diff__now">+4</span></b><b class="is-del"><span class="ui-diff__was">&minus;2</span><span class="ui-diff__now">&minus;3</span></b><span class="ui-diff__bar" aria-hidden="true"><i class="is-add"></i><i class="is-add"></i><i class="is-add"></i><i class="is-del"></i><i class="is-del"></i></span></span>
  </div>
  <div class="ui-diff__hunk"><span>@@ -38,10 +38,11 @@</span> <em class="ui-diff__sig">function assignRoute(job, i = 0) {</em></div>
  <div class="ui-diff__lines">
    <div class="ui-diff__ln"><i>38</i><i>38</i><span class="ui-diff__code" data-i="1"><span class="ui-diff__ind">  </span><span class="k">const</span> cfg = <span class="f">loadConfig</span>(<span class="s">"dispatch"</span>);</span></div>
    <div class="ui-diff__ln is-del"><i>39</i><i></i><span class="ui-diff__code" data-i="1"><span class="ui-diff__ind">  </span><span class="k">while</span> (i++ &lt; <mark class="ui-diff__w"><span class="n">5</span></mark>) {</span></div>
    <div class="ui-diff__ln is-add"><i></i><i>39</i><span class="ui-diff__code" data-i="1"><span class="ui-diff__ind">  </span><span class="k">while</span> (i++ &lt; <mark class="ui-diff__w">cfg.retries</mark>) {</span></div>
    <div class="ui-diff__ln is-target" data-diff-target><i>40</i><i>40</i><span class="ui-diff__code" data-i="2"><span class="ui-diff__ind">    </span><span class="k">const</span> res = <span class="k">await</span> <span class="f">plan</span>(job, <mark class="ui-diff__w"><span class="n">8000</span></mark>);</span></div>
    <div class="ui-diff__sug" data-diff-sug><div class="ui-diff__ln is-add"><i></i><i>40</i><span class="ui-diff__code" data-i="2"><span class="ui-diff__ind">    </span><span class="k">const</span> res = <span class="k">await</span> <span class="f">plan</span>(job, <mark class="ui-diff__w">cfg.timeout</mark>);</span></div></div>
    <div class="ui-diff__thread">
      <div class="ui-diff__by">
        <span class="ui-avatar" data-tone="4">SR</span>
        <span class="ui-diff__name">Senior reviewer</span>
        <span class="ui-diff__time">2m</span>
        <span class="ui-spacer"></span>
        <span class="ui-diff__act" data-diff-act>
          <button class="ui-btn ui-btn--sm ui-diff__apply" type="button" tabindex="-1" data-diff-apply><span class="ui-diff__lbl">Apply suggestion</span><i class="ui-diff__spin" aria-hidden="true"></i></button>
          <span class="ui-chip ui-diff__done"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="m4 8.4 2.6 2.6L12 5.4" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>Applied</span>
        </span>
      </div>
      <div class="ui-diff__msg">Use <code>cfg.timeout</code> here, like the loop.</div>
    </div>
    <div class="ui-diff__ln"><i>41</i><i>41</i><span class="ui-diff__code" data-i="2"><span class="ui-diff__ind">    </span><span class="k">if</span> (res.ok) <span class="k">return</span> res.route;</span></div>
    <div class="ui-diff__ln is-del"><i>42</i><i></i><span class="ui-diff__code" data-i="2"><span class="ui-diff__ind">    </span><span class="k">await</span> <span class="f">sleep</span>(<mark class="ui-diff__w"><span class="n">1000</span></mark>);</span></div>
    <div class="ui-diff__ln is-add"><i></i><i>42</i><span class="ui-diff__code" data-i="2"><span class="ui-diff__ind">    </span><span class="k">await</span> <span class="f">sleep</span>(<mark class="ui-diff__w"><span class="f">backoff</span>(i, cfg.baseMs)</mark>);</span></div>
    <div class="ui-diff__ln is-add"><i></i><i>43</i><span class="ui-diff__code" data-i="2"><span class="ui-diff__ind">    </span>log.<span class="f">warn</span>(<span class="s">"retry"</span>, job.id);</span></div>
    <div class="ui-diff__ln"><i>43</i><i>44</i><span class="ui-diff__code" data-i="1"><span class="ui-diff__ind">  </span>}</span></div>
    <div class="ui-diff__ln"><i>44</i><i>45</i><span class="ui-diff__code" data-i="1"><span class="ui-diff__ind">  </span><span class="k">throw new</span> <span class="f">RouteError</span>(job.id);</span></div>
    <div class="ui-diff__ln"><i>45</i><i>46</i><span class="ui-diff__code" data-i="0">}</span></div>
  </div>
</div>`;

const termTick = `<svg class="ui-term__tick" viewBox="0 0 16 16" aria-hidden="true"><path d="m3.5 8.4 2.8 2.8 6.2-6.4"/></svg>`;

/** Phase 4, Deployment: migrations, checks and a staged release. */
export const DEPLOY_TERMINAL = `
<div class="ui ui-panel ui-term" data-ui="terminal-run">
  <div class="ui-term__head">
    <span class="ui-dots" aria-hidden="true"><i></i><i></i><i></i></span>
    <span class="ui-term__title">platform/api</span>
    <span class="ui-meta">release</span>
    <span class="ui-spacer"></span>
    <span class="ui-chip ui-chip--plain ui-term__branch"><svg viewBox="0 0 16 16" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="5" cy="3.5" r="1.5"/><circle cx="5" cy="12.5" r="1.5"/><circle cx="11" cy="5.5" r="1.5"/><path d="M5 5v6M11 7c0 2.6-6 1.8-6 4"/></svg>main</span>
  </div>
  <div class="ui-term__screen" data-term-screen>
    <div class="ui-term__track" data-term-track>
      <div class="ui-term__ln ui-term__cmd"><span class="ui-term__cwd">~/<span class="ui-term__up">platform/</span>api</span><span class="ui-term__sig">$</span><span class="ui-term__typed" data-term-cmd>bin/release production</span></div>
      <div class="ui-term__ln ui-term__meter" data-term-out data-term-meter><span class="ui-term__bar" style="--p:1"><i></i></span><span class="ui-term__count" data-term-count>4 of 4 steps</span></div>
      <div class="ui-term__ln ui-term__log" data-term-out data-term-step>${termTick}<span class="ui-term__path">database migrations</span><span class="ui-term__n">applied</span><span class="ui-term__t">2.1s</span></div>
      <div class="ui-term__ln ui-term__log" data-term-out data-term-step>${termTick}<span class="ui-term__path">health checks</span><span class="ui-term__n">passed</span><span class="ui-term__t">4.8s</span></div>
      <div class="ui-term__ln ui-term__log" data-term-out data-term-step>${termTick}<span class="ui-term__path">canary at 10%</span><span class="ui-term__n">no errors</span><span class="ui-term__t">5m</span></div>
      <div class="ui-term__ln ui-term__log" data-term-out data-term-step>${termTick}<span class="ui-term__path">rollout to 100%</span><span class="ui-term__n">complete</span><span class="ui-term__t">1m</span></div>
      <div class="ui-term__ln ui-term__gap" data-term-out aria-hidden="true"></div>
      <div class="ui-term__ln ui-term__sum" data-term-out><span class="ui-term__key">Alerts</span><span class="ui-term__val">on call</span><span class="ui-term__dim">(runbook linked)</span></div>
      <div class="ui-term__ln ui-term__done" data-term-out data-term-done><span class="ui-term__ok"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="m4.5 8.3 2.4 2.4 4.6-5"/></svg></span><b>Released</b><span class="ui-term__dim">rollback ready</span></div>
      <div class="ui-term__ln ui-term__cmd" data-term-next><span class="ui-term__cwd">~/<span class="ui-term__up">platform/</span>api</span><span class="ui-term__sig">$</span><span class="ui-term__typed"></span><i class="ui-term__caret" aria-hidden="true"></i></div>
    </div>
  </div>
</div>`;

/** Phase 5, Optimization: what production monitoring reports back. Illustrative events, no client claims. */
export const OPTIMIZATION_NOTIFY = `
<div class="ui ui-notify" data-ui="notify">
  <ul class="ui-notify__list" data-notify-list>
    <li class="ui-note"><span class="ui-note__ico"><svg class="ui-icon" viewBox="0 0 16 16"><path d="m3.5 8.4 2.8 2.8 6.2-6.4"/></svg></span><span class="ui-note__text"><span class="ui-note__title">p95 latency back under target<time>now</time></span><span class="ui-note__body">Reports endpoint, after the index change</span></span><span class="ui-btn ui-btn--sm ui-note__btn">Open</span></li>
    <li class="ui-note"><span class="ui-avatar ui-note__av" data-tone="5">SR</span><span class="ui-note__text"><span class="ui-note__title">Slow query fixed<time>2h</time></span><span class="ui-note__body">Dashboard export, read from the replica</span></span></li>
    <li class="ui-note"><span class="ui-note__ico"><svg class="ui-icon" viewBox="0 0 16 16"><path d="m3.5 8.4 2.8 2.8 6.2-6.4"/></svg></span><span class="ui-note__text"><span class="ui-note__title">Weekly performance report sent<time>1d</time></span><span class="ui-note__body">Against the targets set in discovery</span></span></li>
  </ul>
</div>`;

/**
 * A case study's documented result as a two-bar chart: before and after, nothing in between
 * (no invented series). Values come from the case studies on the current site.
 */
export function caseStat(o: {
  label: string;
  num: string;
  delta: string;
  sub: string;
  before: number;
  after: number;
}) {
  return `
<div class="ui ui-panel ui-stat" data-ui="stat" data-values="${o.before},${o.after}" data-prev="${o.before},${o.before}">
  <div class="ui-stat__head">
    <div class="ui-stat__top"><span class="ui-stat__label">${o.label}</span></div>
    <div class="ui-stat__line">
      <span class="ui-stat__num" data-stat-num>${o.num}</span>
      <span class="ui-chip ui-chip--plain ui-stat__delta">${o.delta}</span>
    </div>
    <div class="ui-stat__sub">${o.sub}</div>
  </div>
  <div class="ui-stat__chart">
    <svg class="ui-stat__svg" viewBox="0 0 400 120" preserveAspectRatio="none" aria-hidden="true">
      <path class="ui-stat__grid" d="M0 30.5H400M0 60.5H400M0 90.5H400"/>
      <path class="ui-stat__cover" fill-rule="evenodd" d=""/>
      <g class="ui-stat__bars"></g>
    </svg>
    <div class="ui-stat__axis" aria-hidden="true"><span>Before</span><span>After</span></div>
  </div>
</div>`;
}
/** Hero picture: the client system INX designs, as one diagram held still (service: at most one). */
export const HERO_DIAGRAM_SPEC = {
  layout: "fanin",
  alt: "A web app, a mobile app, SAP, Salesforce, PostgreSQL and OpenAI connected through one API layer to one operations view.",
  sources: [
    { label: "Web app", icon: "react", sub: "Customers" },
    { label: "Mobile app", icon: "android-icon", sub: "Field teams" },
    { label: "SAP", icon: "sap", sub: "ERP" },
    { label: "Salesforce", icon: "salesforce", sub: "CRM" },
    { label: "PostgreSQL", icon: "postgres", sub: "App data" },
    { label: "OpenAI", icon: "openai", sub: "Documents" },
  ],
  target: { label: "API layer", icon: "ui:database" },
  then: { label: "Operations view", icon: "ui:chart-column", meta: "live" },
  ground: "none",
  motion: { pulse: "none" },
};

const inxMark = `<svg class="ui-brand" aria-hidden="true" fill="currentColor" viewBox="0 0 691 341"><path d="M0 0H79V341H0Z"/><path d="M124 0H213L403 233Q409 241 415 233L463.5 168.3L326 0H421L560.5 170.7L437 333Q431 341 421 341H399Q389 341 383 333L200 110V341H124Z"/><path d="M596 0H691L571 158L524 95Z"/><path d="M531 253L576 195L691 341H596Z"/></svg>`;

/** Hero window: INX's delivery workspace for a client platform. Roles, not people; illustrative workstreams. */
export const HERO_WINDOW = `
<div class="ui ui-panel ui-win" data-ui="window" data-open="In review" data-work="Reviewing" data-done="Approved">
  <div class="ui-win__bar">
    <span class="ui-dots" aria-hidden="true"><i></i><i></i><i></i></span>
    <span class="ui-win__crumb">${inxMark}Client platform <i>/</i> <b>Delivery</b></span>
    <span class="ui-spacer"></span>
    <span class="ui-win__search" aria-hidden="true"><svg class="ui-icon" viewBox="0 0 16 16"><circle cx="7" cy="7" r="4.5"/><path d="m10.5 10.5 3 3"/></svg><span class="ui-win__ph">Search</span><span class="ui-kbd">/</span></span>
  </div>
  <div class="ui-win__body">
    <nav class="ui-win__side" aria-hidden="true">
      <span class="ui-win__nav is-on"><svg class="ui-icon" viewBox="0 0 16 16"><path d="M2.5 9h3l1 1.5h3l1-1.5h3"/><path d="M2.5 9 4 3.5h8L13.5 9v3.5h-11z"/></svg>In review<em>4</em></span>
      <span class="ui-win__nav"><svg class="ui-icon" viewBox="0 0 16 16"><circle cx="8" cy="8" r="5.5"/><path d="M8 5v3l2 1.5"/></svg>Planned<em>9</em></span>
      <span class="ui-win__nav"><svg class="ui-icon" viewBox="0 0 16 16"><path d="m3.5 8.4 2.8 2.8 6.2-6.4"/></svg>Shipped</span>
      <span class="ui-win__label">Views</span>
      <span class="ui-win__nav"><span class="ui-win__hash">#</span>Architecture</span>
      <span class="ui-win__nav"><span class="ui-win__hash">#</span>Releases</span>
    </nav>
    <div class="ui-win__main">
      <div class="ui-win__cols" aria-hidden="true"><span>Owner</span><span>Workstream</span><span>Status</span><span>Age</span></div>
      <ul class="ui-win__rows">
        <li class="ui-win__row" data-row><span class="ui-avatar" data-tone="1">AR</span><span class="ui-win__who">Architect</span><span class="ui-win__sub">Architecture document v1</span><span class="ui-win__st is-done" data-st>Approved</span><span class="ui-win__age">2d</span></li>
        <li class="ui-win__row" data-row><span class="ui-avatar" data-tone="3">BE</span><span class="ui-win__who">Backend lead</span><span class="ui-win__sub">API layer and ERP sync</span><span class="ui-win__st" data-st>In review</span><span class="ui-win__age">3h</span></li>
        <li class="ui-win__row" data-row><span class="ui-avatar" data-tone="4">MO</span><span class="ui-win__who">Mobile lead</span><span class="ui-win__sub">Offline orders on Android</span><span class="ui-win__st" data-st>In review</span><span class="ui-win__age">5h</span></li>
        <li class="ui-win__row" data-row><span class="ui-avatar" data-tone="2">QA</span><span class="ui-win__who">QA engineer</span><span class="ui-win__sub">Regression suite, release 2</span><span class="ui-win__st is-you" data-st>Needs you</span><span class="ui-win__age">1d</span></li>
        <li class="ui-win__row" data-row><span class="ui-avatar" data-tone="5">DE</span><span class="ui-win__who">Data engineer</span><span class="ui-win__sub">Reporting pipeline</span><span class="ui-win__st" data-st>In review</span><span class="ui-win__age">6h</span></li>
        <li class="ui-win__row" data-row><span class="ui-avatar" data-tone="3">OP</span><span class="ui-win__who">DevOps</span><span class="ui-win__sub">Staging release with rollback</span><span class="ui-win__st is-done" data-st>Approved</span><span class="ui-win__age">1d</span></li>
      </ul>
    </div>
  </div>
</div>`;

/** Hero small card: the Architecture Sprint's five deliverables, arriving in turn (the card's loop). */
export const SPRINT_CHECKLIST = `
<div class="ui ui-panel ui-checks" data-ui="checklist">
  <div class="ui-checks__head">
    <div class="ui-title">Architecture Sprint</div>
    <span class="ui-spacer"></span>
    <div class="ui-meta" data-checks-count>2 of 5</div>
  </div>
  <div class="ui-checks__bar"><i data-checks-bar style="--k:0.4"></i></div>
  <ul class="ui-checks__list">
    <li class="ui-check is-done"><span class="ui-check__box">${tick}</span><span class="ui-check__label">Architecture document</span></li>
    <li class="ui-check is-done"><span class="ui-check__box">${tick}</span><span class="ui-check__label">Risk register</span></li>
    <li class="ui-check"><span class="ui-check__box">${tick}</span><span class="ui-check__label">Stack decision record</span></li>
    <li class="ui-check"><span class="ui-check__box">${tick}</span><span class="ui-check__label">Delivery estimate</span></li>
    <li class="ui-check"><span class="ui-check__box">${tick}</span><span class="ui-check__label">Proof of concept</span></li>
  </ul>
</div>`;
