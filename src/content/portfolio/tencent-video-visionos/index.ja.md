---
title: "Tencent Video for visionOS"
excerpt: "Apple Vision Pro 向け Tencent Video の初期リリース責任者・コア開発者として、SwiftUI アーキテクチャ、動的ページフレームワーク、プラグイン式プレーヤーをゼロから構築。中国でのローンチパートナーアプリとして WWDC24 でも紹介された。"
language: "ja"
translationKey: "tencent-video-visionos"
role: "初期リリースリード・コア開発者"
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
  <video controls playsinline preload="metadata" poster="/media/tencent-video-visionos/demo-poster.jpg" width="1920" height="1080" aria-label="Tencent Video for visionOS プロダクトデモ動画" style="display:block;width:100%;height:auto;aspect-ratio:16/9;object-fit:contain;background:#111;border-radius:12px;">
    <source src="/media/tencent-video-visionos/demo.mp4" type="video/mp4">
    <a href="/media/tencent-video-visionos/demo.mp4">デモ動画をダウンロード。</a>
  </video>
</figure>

## プロジェクト概要

Tencent Video for visionOS は、2024 年 6 月の Apple Vision Pro 中国発売にあわせてリリースされたネイティブ空間動画アプリです。visionOS の空間コンピューティング特性を活かし、ネイティブ SwiftUI インターフェース、人気映像 IP を題材にした 3D 没入環境、そして没入型 3D シネマ視聴体験を提供しています。

## 主な担当・貢献

- **SwiftUI アプリアーキテクチャのゼロからの構築**：初期リリースのリード兼メイン開発者として、クライアント全体設計、デザイントークン基盤、ホーム画面・詳細ページ、メディアおよびバックエンドデータ連携を担当。初期リリースにおけるコミット数は全体の約 **61%** を占め、2 番目のコントリビューターの約 **3.2 倍**に達しました。
- **動的ページフレームワーク（UNPageKit / MVLPageKit）**：Tencent Video の複雑なカード型フィードプロトコル（UN / VL）に対応する SwiftUI ベースの動的ページフレームワークを設計・開発。ページネーション、リフレッシュ、カード再利用、セクション間双方向通信を統一し、visionOS のローンチを支えただけでなく、iOS・tvOS 版にも展開されました。
- **プラグイン式プレーヤーとコンポーネント適応**：拡張性の高いプラグイン式プレーヤーアーキテクチャを設計・実装し、既存 iOS 基盤コンポーネントの visionOS 対応、再利用可能なカード・ページプロトコルの整備、継続的デリバリーのための CI/CD パイプライン構築を推進しました。

## 成果・評価

|                      Apple Store デモゾーン（北京）                       |                Apple WWDC24                 |
| :-----------------------------------------------------------------------: | :-----------------------------------------: |
| ![Apple Store 北京の Apple Vision Pro デモゾーン](./apple-store-demo.jpg) | ![Apple WWDC24 公式ロゴ](./wwdc24-logo.jpg) |

- **Apple Vision Pro 中国ローンチパートナー**：Apple Store の店頭デモ体験に組み込まれたわずか 2 つのサードパーティアプリのうちの 1 つとして採用されました。
- **WWDC24 で紹介**：WWDC24 のセッションで個別に紹介された唯一の中国動画プロダクトとなり、チームとして開発者向けセッションにも登壇。Apple チームとの連携を通じて、空間アプリのプラットフォームガイドラインと品質基準への深い知見を培いました。
- **技術表彰**：Tencent **PCG OVBU Technical Excellence Award** を受賞。

## 関連リンク

- **公式プロジェクト紹介**：[Tencent MXD — Tencent Video for visionOS 紹介記事](https://mxd.tencent.com/post/5716)
- **関連技術記事**：[従来のストリーミングを visionOS へ：3D・180°・360° 動画の再生パイプライン](/ja/post/bringing-streaming-to-visionos/)
