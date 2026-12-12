# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/zh-CN/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/lang/zh-CN/).

## [未发布]

## [0.1.0] - 2026-12-12

### Added

- 首个公开发布版本：合并用量与费用的药丸、按模型明细、单价设置页与子代理费用汇总。
- 新增 GitHub Actions 发布工作流：推送 `v*` 标签时从本文件提取对应版本的说明并创建 Release。

### Changed

- 版本号从本地开发序列 1.4.1 重置为首个公开发布版本 0.1.0；此前版本均未打标签、未发布。

### Fixed

- 子代理金额在只停留在父页面时显示「未定价」：父页面强制读取子会话费用投影，绕开 DSH 的 `ready` 短路。
