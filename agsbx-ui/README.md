# agsbx-ui —— argosbx 交互式菜单壳

给 [yonggekkk/argosbx](https://github.com/yonggekkk/argosbx) 加一个终端交互菜单，同时**不复制上游逻辑**、**自动跟随上游更新**。

## 跑

```bash
bash <(curl -Ls https://raw.githubusercontent.com/GuuVa999/agsbx-ui/main/agsbx-ui.sh)
```

装成全局命令：

```bash
curl -Ls https://raw.githubusercontent.com/GuuVa999/agsbx-ui/main/install.sh | bash
agsbx-ui
```

## 文件

| 文件 | 说明 |
|---|---|
| `agsbx-ui.sh` | 主程序，交互菜单 + 调用上游 |
| `install.sh` | 安装到 `/usr/local/bin/agsbx-ui` |

完整设计说明见 [`agsbx-ui/README.md`](agsbx-ui/README.md)。
