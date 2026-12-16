---
title: BatteryMonitor (电池监控器)
excerpt: 把鼠标、耳机、键盘、手柄的剩余电量常驻显示在任务栏右下角，免装厂商套件、离线可用，面向国内用户的中文维护版。
date: 2026-12-09 10:10:00
category: 工具
tags: [Windows, 效率, 工具推荐]
banner: "https://images.pexels.com/photos/38040017/pexels-photo-38040017.jpeg"
---

🖱️ 无线鼠标、耳机突然没电，翻遍设置也找不到剩余电量？这个小工具把电量数字直接钉在任务栏右下角，双击即用，可能正好帮得上忙 ✨

## 🎯 一、它解决什么问题

无线设备的电量，平时要么得装厂商套件才能看到，要么等到断连了才想起来充电 🔌 不同品牌各有一套软件，装多了还占后台。

BatteryMonitor 把鼠标、耳机、键盘、手柄的电量百分比直接放到 Windows 任务栏右下角，**常驻显示、一眼可见**。不用装任何厂商软件，也不联网上传设备数据 🔒

## ✨ 二、主要功能

- 🖥️ **任务栏实时显示**：电量百分比常驻托盘，随时扫一眼就知道该不该充电。
- 🎨 **品牌配色**：小米显示橙色、VXE 显示青绿色，品牌色默认开启；也支持 PlayStation、Xbox、苹果、Jabra 等品牌。
- 🔤 **同类设备区分**：同时接多个鼠标或耳机时，图标角标显示 `VXE`、`小米`、`PRO` 等缩写，一眼分清哪个是哪个。
- 🌗 **主题适配**：深色、浅色任务栏下图标都清晰可见。
- 🔒 **离线运行**：不联网也能用；右键菜单的反馈入口只有点击后才会打开网页。

## 📦 三、下载与安装

项目地址：[HongBing5/battery-monitor](https://github.com/HongBing5/battery-monitor)

打开 Releases 页面（[https://github.com/HongBing5/battery-monitor/releases/latest](https://github.com/HongBing5/battery-monitor/releases/latest)），下载最新的安装包 ⬇️

- 🪟 **安装版**：`BatteryMonitor-HB-Setup-1.0.9-hb5.exe`，双击运行，一路下一步即可，**不需要管理员权限**。
- 📦 **便携版**：`BatteryMonitor-HB-1.0.9-hb5-portable.zip`，解压后运行 `WirelessBattery.exe`。

> ⚠️ 已经装过旧版本的话，直接覆盖安装即可，设置不会丢，不需要先卸载。首次运行时若出现 SmartScreen 提示，点「仍要运行」即可。

## 🚀 四、三步上手

| 步骤 | 操作 |
|---|---|
| 1️⃣ 第一步 | 下载并安装 / 解压本项目 📂 |
| 2️⃣ 第二步 | 把无线设备连上 Windows，完成蓝牙配对 👀 |
| 3️⃣ 第三步 | 看任务栏右下角，电量百分比已常驻显示 💾 |

## ❓ 五、常见问题

🔌 **Q：设备连上了，但任务栏不显示电量？**

蓝牙设备需要先在 Windows 里完成连接 / 配对。Windows 能读到电量，这个工具才会显示；如果系统本身看不到该设备的电量，工具也无能为力。

🔤 **Q：为什么有的设备没有品牌角标？**

角标只在同类设备多于一个时出现。只有一个耳机或鼠标时不需要区分，就不会显示角标。

📮 **Q：怎么反馈新设备支持？**

右键菜单选择「反馈 / 请求新设备…」，会打开我的爱发电动态，在评论区留言即可，我会持续适配国内常见设备。

## 💬 六、写在最后

这个小工具把「电量到底还剩多少」这件小事变得一目了然：不装厂商套件、不联网上传数据、双击就能用。目前仍在持续维护，遇到问题或想适配新设备，欢迎在 GitHub Issues 里反馈 🐛

如果它帮到了你，欢迎在爱发电随手支持一下 ☕

*   🏠 项目地址：[https://github.com/HongBing5/battery-monitor](https://github.com/HongBing5/battery-monitor)
*   ⬇️ 下载页面：[https://github.com/HongBing5/battery-monitor/releases/latest](https://github.com/HongBing5/battery-monitor/releases/latest)
*   ☕ 支持作者：[https://ifdian.net/a/hongbing5](https://ifdian.net/a/hongbing5)

> 本文章采用 CC BY-NC-SA 4.0 进行许可。
