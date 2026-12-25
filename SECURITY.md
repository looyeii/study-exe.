# 安全与隐私说明 (Security Policy)

## 密钥与数据安全

- 本应用的云端 API 密钥均通过 Electron `safeStorage`（Windows DPAPI）加密存储于本机用户目录，不以明文落盘，也不会上传至本仓库作者或第三方。
- 未主动开启云端服务时，离线 OCR 与本地题库解析完全在本机完成。

## 漏洞反馈

如发现安全漏洞（如 IPC 权限绕过、命令注入或敏感信息泄露），请勿在公开 Issue 中直接披露利用细节，建议通过 GitHub Security Advisories 私密反馈。
