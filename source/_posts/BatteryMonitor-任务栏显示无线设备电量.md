---
title: BatteryMonitor：在 Windows 任务栏直接看无线设备电量
excerpt: 一个免费开源的小工具，把鼠标、耳机、键盘、手柄的剩余电量显示在任务栏右下角。本文记录中文维护版的安装、品牌配色与常见问题。
date: 2026-12-09 10:10:00
tags: [工具, Windows, 效率]
category: 工具
banner: "https://images.pexels.com/photos/38040017/pexels-photo-38040017.jpeg"
---

## 一、它解决什么问题

无线鼠标、耳机、键盘、手柄的电量，平时要么靠厂商软件，要么等到断连才想起来充电。这个小工具把电量数字直接放到 Windows 任务栏右下角，鼠标、耳机、键盘、手柄都能显示，不用装任何厂商套件。

## 二、主要功能

- **任务栏实时显示**：电量百分比常驻托盘，一眼就能看到。
- **品牌配色**：小米显示橙色、VXE 显示青绿色，品牌色默认开启；也支持 PlayStation、Xbox、苹果、Jabra 等品牌。
- **同类设备区分**：同时接多个鼠标或耳机时，图标角标会显示 `VXE`、`小米`、`PRO` 等缩写，方便分辨哪个是哪个。
- **主题适配**：深色、浅色任务栏下图标都清晰可见。
- **离线运行**：不联网也能用；右键菜单的反馈入口只有点击后才会打开网页。

## 三、下载与安装

项目地址：[HongBing5/battery-monitor](https://github.com/HongBing5/battery-monitor)

打开 Releases 页面（https://github.com/HongBing5/battery-monitor/releases），下载最新的安装包：

- 安装版：`BatteryMonitor-HB-Setup-1.0.9-hb5.exe`
- 便携版：`BatteryMonitor-HB-1.0.9-hb5-portable.zip`

安装版双击运行，一路下一步即可，**不需要管理员权限**。已经装过旧版本的话直接覆盖安装，设置不会丢，不需要先卸载。便携版解压后运行 `WirelessBattery.exe` 即可。

## 四、常见问题

**Q：设备连上了，但任务栏不显示电量？**

蓝牙设备需要先在 Windows 里完成连接 / 配对。 Windows 能读到电量，这个工具才会显示；如果系统本身看不到该设备的电量，工具也无能为力。

**Q：为什么有的设备没有品牌角标？**

角标只在同类设备多于一个时出现。只有一个耳机或鼠标时，不需要区分，就不会显示角标。

**Q：怎么反馈新设备支持？**

右键菜单选择「反馈 / 请求新设备...」，会打开我的爱发电动态，在评论区留言即可，我会持续适配国内常见设备。

## 五、项目来源与致谢

本项目基于 [krisgfx9/Wireless-Device-Battery-Monitor](https://github.com/krisgfx9/Wireless-Device-Battery-Monitor) 二次开发，是面向中文用户的**维护版**：新增小米 / VXE 配色、品牌色默认开启、中文文档与安装界面。

原项目仍在更新，本项目不替代原项目。遵循 GPL-3.0 许可，保留原作者致谢；原图标作者 nik-txt 的署名同样保留。

## 六、支持本项目

软件永久免费，没有广告，也不会上传你的设备数据。如果它帮到了你，欢迎在我的爱发电主页随手支持一下，或直接在评论区反馈设备型号和使用问题：

[https://ifdian.net/a/hongbing5](https://ifdian.net/a/hongbing5)
