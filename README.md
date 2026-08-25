<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./assets/profile-banner-dark.png">
  <source media="(prefers-color-scheme: light)" srcset="./assets/profile-banner-light.png">
  <img alt="Renan Melo — product and systems engineering across agentic software, runtimes and verifiable infrastructure" src="./assets/profile-banner-dark.png" width="100%">
</picture>

<div align="center">

# Renan Melo

### Product & Systems Engineer · SNE Labs

I build software where AI can take real work from conversation to outcome<br>
with explicit authority, durable state, observable execution and human control.

**Currently building Lisa — the flagship product of SNE Labs.**

<br>

<a href="https://assistentelisa.online/"><img alt="Meet Lisa" src="https://img.shields.io/badge/Lisa-Meet_the_product-111827?style=for-the-badge"></a>
<a href="https://app.assistentelisa.online/"><img alt="Open Lisa" src="https://img.shields.io/badge/Lisa-Open_app-262626?style=for-the-badge"></a>
<a href="https://renan.snelabs.space"><img alt="Open portfolio" src="https://img.shields.io/badge/Portfolio-Open-374151?style=for-the-badge"></a>
<a href="https://linkedin.com/in/renan-melo-connexions"><img alt="Connect on LinkedIn" src="https://img.shields.io/badge/LinkedIn-Connect-0A66C2?style=for-the-badge&logo=linkedin"></a>

<br><br>

São Paulo, Brazil · Building products, runtimes and agent infrastructure

</div>

## Flagship — Lisa

<table>
  <tr>
    <td width="48%" valign="top">
      <a href="https://assistentelisa.online/">
        <img src="https://assistentelisa.online/og-lisa.png" alt="Lisa by SNE Labs" width="100%">
      </a>
    </td>
    <td width="52%" valign="top">
      <h2>Lisa by SNE Labs</h2>
      <p><code>ACTIVE — PUBLIC PRODUCT</code></p>
      <p><strong>Work with her, from conversation to result.</strong></p>
      <p>Lisa is an AI work product designed to keep context, decisions, files and outcomes inside work that continues beyond a single chat.</p>
      <p><strong>Current product surface</strong></p>
      <ul>
        <li>Conversation connected to real work</li>
        <li>Durable Works, Memory and Account continuity</li>
        <li>Calendar, booking, finance, taskboard and search surfaces</li>
        <li>Observable execution instead of hidden model activity</li>
        <li>Lisa Business for company workflows</li>
      </ul>
      <p>
        <a href="https://assistentelisa.online/">Product</a> ·
        <a href="https://app.assistentelisa.online/">Open Lisa</a> ·
        <a href="https://app.assistentelisa.online/business">Lisa Business</a>
      </p>
    </td>
  </tr>
</table>

![Lisa status](https://img.shields.io/badge/status-active_public_product-16a34a)
![Lisa surface](https://img.shields.io/badge/product-web_application-111827)
![Lisa publisher](https://img.shields.io/badge/publisher-SNE_Labs-374151)

### Product model

```text
Lisa
  → Work
    → Conversation
    → Context
    → Decisions
    → Files
    → Results
  → continuity through Works / Memory / Account
  → Lisa Business when Lisa works for a company
```

The browser does not call the model provider directly. Lisa App talks to a first-party Lisa Runtime through its own web-chat API and secure session boundary. The product and runtime repositories are private while Lisa is under active development; the public product is live at `app.assistentelisa.online`.

## What I am building around it

<table>
  <tr>
    <td width="33%" valign="top">
      <h3>Lisa Runtime</h3>
      <p>The first-party execution layer behind Lisa: conversation, knowledge, tools, actions, work continuity and business capabilities.</p>
    </td>
    <td width="33%" valign="top">
      <h3>Production systems</h3>
      <p>Agentic software-production infrastructure with explicit work contracts, validation gates, durable coordination and human authority.</p>
    </td>
    <td width="33%" valign="top">
      <h3>Economic infrastructure</h3>
      <p>Governed payment, channel and execution primitives for software and agents that need bounded economic authority.</p>
    </td>
  </tr>
</table>

## System philosophy

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./assets/system-philosophy-dark.png">
  <source media="(prefers-color-scheme: light)" srcset="./assets/system-philosophy-light.png">
  <img alt="Explicit contracts lead to authoritative state, observable execution, deterministic validation and operational evidence" src="./assets/system-philosophy-dark.png" width="100%">
</picture>

## Proof strip

<table>
  <tr>
    <td align="center" width="25%"><strong>● Public product</strong><br>Lisa is available on the web</td>
    <td align="center" width="25%"><strong>✓ First-party runtime</strong><br>Product-owned execution boundary</td>
    <td align="center" width="25%"><strong>✓ Durable work</strong><br>State extends beyond one conversation</td>
    <td align="center" width="25%"><strong>✓ Governed delivery</strong><br>Explicit validation and authority gates</td>
  </tr>
</table>

## Selected systems

<table>
  <tr>
    <td width="50%" valign="top">
      <h3><a href="https://github.com/4LFR3Dv1/Foundry-Pay">Foundry Pay</a></h3>
      <p><code>ACTIVE — PRE-ALPHA</code></p>
      <p>Governed payment infrastructure for agent systems and stablecoin applications.</p>
      <p><strong>Core idea:</strong> separate economic authority from network execution.</p>
      <p><a href="https://github.com/4LFR3Dv1/Foundry-Pay">Repository</a> · <a href="https://github.com/4LFR3Dv1/Foundry-Pay/blob/main/docs/EVIDENCE.md">Evidence</a> · <a href="https://github.com/4LFR3Dv1/Foundry-Pay/actions">CI</a></p>
    </td>
    <td width="50%" valign="top">
      <h3><a href="https://github.com/4LFR3Dv1/Solana-Agent">Solana Agent Runtime</a></h3>
      <p><code>ACTIVE — PRE-ALPHA</code></p>
      <p>Governed runtime for bounded Solana engineering and execution missions.</p>
      <p><strong>Proof:</strong> contracts · policies · approvals · journal · CI</p>
      <p><a href="https://github.com/4LFR3Dv1/Solana-Agent">Repository</a> · <a href="https://github.com/4LFR3Dv1/Solana-Agent/tree/main/docs">Architecture</a> · <a href="https://github.com/4LFR3Dv1/Solana-Agent/actions">CI</a></p>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <h3><a href="https://github.com/4LFR3Dv1/VIRA-">VIRA</a></h3>
      <p><code>LIVE PUBLIC SYSTEM</code></p>
      <p>Synchronized multiplayer football challenges resolved through authoritative match evidence.</p>
      <p><strong>Proof:</strong> deterministic replay · hash-chained ledger · live SSE projections</p>
      <p><a href="https://vira.snelabs.space/?lang=en">Live</a> · <a href="https://github.com/4LFR3Dv1/VIRA-">Source</a> · <a href="https://vira.snelabs.space/public/playback">Playback</a></p>
    </td>
    <td width="50%" valign="top">
      <h3><a href="https://github.com/4LFR3Dv1/Portfolio">Portfolio</a></h3>
      <p><code>LIVE PUBLIC DEPLOYMENT</code></p>
      <p>Bilingual evidence room for architecture, responsibility and public proof.</p>
      <p><strong>Proof:</strong> live cases · verification gate · CI</p>
      <p><a href="https://renan.snelabs.space">Live</a> · <a href="https://github.com/4LFR3Dv1/Portfolio">Repository</a></p>
    </td>
  </tr>
</table>

## Engineering focus

<table>
  <tr>
    <td width="33%" valign="top"><h3>Agentic products</h3><p>AI systems that move from conversation into real work, tools, artifacts and outcomes.</p></td>
    <td width="33%" valign="top"><h3>Authority</h3><p>Server-owned state, explicit boundaries, serialized mutation and fail-closed decisions.</p></td>
    <td width="33%" valign="top"><h3>Evidence</h3><p>Append-only journals, deterministic validation, decision receipts and operational probes.</p></td>
  </tr>
  <tr>
    <td width="33%" valign="top"><h3>Economic systems</h3><p>Bounded payment execution, stablecoin infrastructure and signer/authority separation.</p></td>
    <td width="33%" valign="top"><h3>Real-time systems</h3><p>SSE, WebSockets, projections, recovery and provider normalization.</p></td>
    <td width="33%" valign="top"><h3>Production infrastructure</h3><p>Agent coordination, validation gates, durable work state and human-controlled integration.</p></td>
  </tr>
</table>

## Technology

**Product:** TypeScript, React, Vite, Tailwind CSS<br>
**Runtime:** Node.js, Python, FastAPI, PostgreSQL, SQLite, Redis<br>
**Interfaces:** Web, SSE, WebSockets, Electron and responsive consumer surfaces<br>
**Agents:** tool runtimes, durable journals, policy boundaries, human approvals and validation gates<br>
**Blockchain:** Solana, Anchor, EVM, Tron, stablecoins and governed transaction execution<br>
**Delivery:** Docker, GitHub Actions, Playwright, Vitest, pytest and deterministic test harnesses

## Contact

[Lisa](https://assistentelisa.online/) ·
[Portfolio](https://renan.snelabs.space) ·
[LinkedIn](https://linkedin.com/in/renan-melo-connexions) ·
[Email](mailto:byrenanmelo@gmail.com)
