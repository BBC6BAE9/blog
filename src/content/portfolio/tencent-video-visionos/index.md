---
title: "Tencent Video for visionOS"
excerpt: "Led the initial release of Tencent Video for Apple Vision Pro from the ground up—building the SwiftUI architecture, dynamic page frameworks, and plugin-based player for a China launch partner app featured at WWDC24."
language: "en"
translationKey: "tencent-video-visionos"
role: "Initial Release Lead & Core Contributor"
date: 2024-06-28
tags:
  - visionOS
  - SwiftUI
  - Apple Vision Pro
  - Media Player
  - Architecture
featured: true
draft: false
---

<figure style="margin: 0 0 1.5rem;">
  <video controls playsinline preload="metadata" poster="/media/tencent-video-visionos/demo-poster.jpg" width="1920" height="1080" aria-label="Tencent Video for visionOS product demo video" style="display:block;width:100%;height:auto;aspect-ratio:16/9;object-fit:contain;background:#111;border-radius:12px;">
    <source src="/media/tencent-video-visionos/demo.mp4" type="video/mp4">
    <a href="/media/tencent-video-visionos/demo.mp4">Download demo video.</a>
  </video>
</figure>

## Overview

Tencent Video for visionOS is a native spatial streaming app built for Apple Vision Pro, launching in June 2024 alongside the headset’s debut in China. Designed around visionOS spatial computing capabilities, it combines a native SwiftUI interface with custom 3D environments inspired by major video IPs and an immersive 3D cinema mode.

## Role & Contributions

- **SwiftUI App Architecture from Scratch**: Served as initial release lead and primary developer, designing the overall client architecture, design token system, home screen, detail pages, and media and backend data integration. Authored roughly **61%** of the commits for the initial release—about **3.2×** the next-highest contributor.
- **Dynamic Page Frameworks (UNPageKit & MVLPageKit)**: Built SwiftUI-based dynamic page frameworks for Tencent Video’s UN and VL waterfall feed protocols, handling pagination, refresh, card reuse, and cross-section communication. Beyond powering the visionOS launch, UNPageKit also went on to support Tencent Video on iOS and tvOS.
- **Plugin-Based Player & Platform Adaptation**: Architected a modular, plugin-based video player, adapted existing iOS foundation components for visionOS, established reusable card and page protocols, and set up the CI/CD pipeline to support ongoing releases.

## Impact & Recognition

|                       Apple Store Demo Zone (Beijing)                        |                   Apple WWDC24                   |
| :--------------------------------------------------------------------------: | :----------------------------------------------: |
| ![Apple Vision Pro Demo Zone at Apple Store Beijing](./apple-store-demo.jpg) | ![Apple WWDC24 official logo](./wwdc24-logo.jpg) |

- **Apple Vision Pro Launch Partner in China**: Selected as one of only two third-party apps featured in the built-in Apple Store demo experience for Apple Vision Pro in China.
- **Featured at WWDC24**: The only Chinese video product highlighted in a dedicated WWDC24 session, with the team invited to participate in developer talks. Collaborated closely with Apple on spatial design guidelines and platform delivery standards.
- **Technical Award**: Received Tencent’s **PCG OVBU Technical Excellence Award**.

## Related Links

- **Official Project Write-up**: [Tencent MXD — Designing Tencent Video for visionOS](https://mxd.tencent.com/post/5716)
- **Related Technical Post**: [Bringing Legacy Streaming to visionOS: A Pipeline for 3D, 180°, and 360° Video](/en/post/bringing-streaming-to-visionos/)
