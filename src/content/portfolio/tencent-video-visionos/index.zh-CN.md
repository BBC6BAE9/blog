---
title: "腾讯视频 visionOS 版"
excerpt: "作为首发版本负责人与核心开发者，从零搭建腾讯视频 Apple Vision Pro 原生 SwiftUI 架构、动态页面框架与插件式播放器，推动应用成为中国区首发合作应用并亮相 WWDC24。"
language: "zh-CN"
translationKey: "tencent-video-visionos"
role: "首发版本负责人、核心开发者"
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
  <video controls playsinline preload="metadata" poster="/media/tencent-video-visionos/demo-poster.jpg" width="1920" height="1080" aria-label="腾讯视频 visionOS 版产品演示视频" style="display:block;width:100%;height:auto;aspect-ratio:16/9;object-fit:contain;background:#111;border-radius:12px;">
    <source src="/media/tencent-video-visionos/demo.mp4" type="video/mp4">
    <a href="/media/tencent-video-visionos/demo.mp4">下载演示视频。</a>
  </video>
</figure>

## 项目简介

腾讯视频 visionOS 版是面向 Apple Vision Pro 打造的原生空间视频应用，于 2024 年 6 月随 Apple Vision Pro 在中国区正式发售同步上线。应用充分利用 visionOS 的空间计算特性，提供原生 SwiftUI 空间界面、热门影视 IP 定制 3D 沉浸式环境以及沉浸式 3D 巨幕影院观影体验。

## 核心贡献

- **从零搭建 SwiftUI 应用架构**：担任首发版本负责人与主要开发者，完成整体客户端架构设计、Design Token 体系建设，以及首页、详情页、媒体数据与后端服务接入。在首发版本中，个人代码提交次数约占总数的 **61%**，约为第二位贡献者的 **3.2 倍**。
- **动态页面框架 UNPageKit 与 MVLPageKit**：围绕腾讯视频复杂瀑布流卡片协议（UN / VL 协议），设计并开发基于 SwiftUI 的动态页面框架，统一承接分页加载、刷新、卡片复用与跨模块双工通信。除支撑 visionOS 首发上线外，UNPageKit 亦复用于腾讯视频 iOS 与 tvOS 客户端。
- **播放器插件式架构与基础组件适配**：设计并实现可扩展的播放器插件式架构，将既有 iOS 基础组件兼容适配至 visionOS，制定可复用的卡片与页面协议，并搭建 CI/CD 自动化交付流水线以支撑后续持续迭代。

## 项目成果

|                     Apple Store 线下体验区（北京）                      |                Apple WWDC24                 |
| :---------------------------------------------------------------------: | :-----------------------------------------: |
| ![Apple Vision Pro 北京 Apple Store 线下体验区](./apple-store-demo.jpg) | ![Apple WWDC24 官方标志](./wwdc24-logo.jpg) |

- **Apple Vision Pro 中国区首发合作应用**：入选 Apple Store 线下体验设备内置演示体验，成为内置演示中展示的仅有的两款第三方应用之一。
- **亮相 WWDC24**：成为 WWDC24 专题演讲中唯一获得专门介绍的中国视频产品，团队受邀参与相关开发者演讲；合作期间与 Apple 团队紧密协作，沉淀了按其平台规范设计与交付空间应用的经验。
- **技术认可**：项目获腾讯 **PCG OVBU 卓越技术奖**。

## 相关资料

- **项目设计介绍**：[腾讯 MXD — 腾讯视频 visionOS 版项目介绍](https://mxd.tencent.com/post/5716)
- **延伸技术文章**：[把传统流媒体带到 visionOS：面向 3D、180° 与 360° 视频的播放管线](/post/bringing-streaming-to-visionos/)
