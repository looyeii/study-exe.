# 参与贡献 (Contributing)

欢迎通过 Issue 或 Pull Request 参与改进「课程随身练」桌面端！

## 开发流程

1. Fork 本仓库并创建特性分支（如 `feat/xxx` 或 `fix/xxx`）。
2. 安装依赖并拉取本地模型：
   ```bash
   npm install
   npm run download-models
   ```
3. 修改代码后运行语法检查与端到端冒烟测试：
   ```bash
   npm run smoke
   ```
4. 提交清晰的 Commit Message 并发起 Pull Request。

## 贡献规范

- 请勿提交任何个人 API Key、账号令牌或受版权保护的商业/机密试题原件。
- 涉及 OCR 或分题模型改动时，请确保无数据泄露并附带测试结果说明。
