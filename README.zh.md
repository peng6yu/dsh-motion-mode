# dsh-motion-mode · 动效模式

DeepSeek Harness 的**动效方向** agent 预设：标准模式 + 一段成片流程——从 119 个动效方向里挑一个，
把片子写成按场景与节拍计的 `plan.json`，做成「时间是唯一输入」的 HTML 合成，用内置渲染器导出 MP4，
再逐帧读联系表与关键帧、当场修掉看到的问题。

## 安装

包里声明了一个 `@deepseek-ai/dsh-agent-preset`（`cordis.patch.yml`），装上就等于在输入框的
预设选择器里多一个 **动效模式**，其他模式不受影响。

```sh
dsh plugin --profile web add "/absolute/path/to/od-motion-preset"
# 确认 profiles/web/package.json 的 dsh.profile.bundles 里列出它
# 重启 DSH 服务，然后在输入框的预设选择器里选「动效模式」
```

依赖：Node ≥ 22.19；渲染需要 `PATH` 里有 `chrome`/`chromium`；编码需要 `ffmpeg`。
合成本身只用浏览器就能打开。

## 用法

直接要一条片子，agent 会跑完整条流程，并告诉你它在帧里看到了什么。

> 「给一个叫 Ledger 的笔记应用做 10 秒发布片。暗色、克制、只讲一个数字：4 ms 同步。竖版，发抖音。」

```bash
node skills/motion-mode/scripts/motion.mjs list --tier style   # 目录
node skills/motion-mode/scripts/motion.mjs show swiss          # 一张牌
node skills/motion-mode/scripts/motion.mjs init film --direction swiss
node skills/motion-mode/scripts/motion.mjs check film/plan.json
node skills/motion-mode/scripts/render.mjs film/index.html --stills 1.5,4.2,7.5
node skills/motion-mode/scripts/render.mjs film/index.html --out film/out
```

`skills/motion-mode/examples/` 里有一条做完的片子：plan、合成、渲染结果。

## 目录里的两类牌

| 层 | 数量 | 回答 | 内容 |
|---|---|---|---|
| `style` | 23 | 这片子**长什么样** | 调色板、字体栈、五条布局规则、标志性动作、避雷 |
| `recipe` | 96 | 这片子的**活是什么** | 外观表、以毫秒计的运镜节拍、输入、避雷、验收句 |

`skills/motion-mode/directions/INDEX.md` 是两类牌的一页索引。style 牌是绑定的（只用它的色板），
recipe 牌是起手式。

在这个目录之上还有 **`motion-library`**：OpenMotion 自己的 104 张创意方向卡
（气泡场、纸偶定格、液态玻璃标志、编辑式海报、多机位剪辑……），原样带进包里当数据用，
在那个 skill 目录下 `node scripts/library.mjs list | grep | show` 查。目录里的牌太抽象时，
它给的是现成的 Look / Motion / Type 表，翻译成 token 和节拍就能用。

**`openmotion-vendor`** 装的是上游剩下的部分——267 MB，不属于 npm 包：Studio 应用、1,380 个
工程模板、设计系统、组件库、品牌套件、文档和示例成片。它的
`scripts/fetch-openmotion.mjs` 一条命令把整棵树拉下来（默认落在 `~/.dsh/motion/openmotion-main`）。

## 被强制的，不是建议

- **阅读时间**：每场景 `0.5s + 0.3s × 字数`，装不下就拒绝出 plan。
- **节拍栅格**：场景长度落在整拍或半拍上。
- **颜色**：style 牌只允许它自己的色板 + 用户品牌色。
- **确定性**：合成只能由 `seek(t)` 画出，重渲一帧不差。
- **证据**：没读过联系表、海报帧、每场景一张全尺寸静帧，就不算渲染完。

## 不做的事

- 没有声音：MP4 是静音的，配音/配乐按 `references/sound-narrative.md` 交接。
- 没有 3D/着色器：`render: webgl` 的牌只能用 CSS/Canvas2D 近似，agent 会明说。
- 不上传、不排期：只产出文件。

## 目录结构

```
cordis.patch.yml                      预设声明（由 standard 生成，行级对齐）
skills/motion-mode/SKILL.md           七阶段流程
skills/motion-mode/references/        剧本、运镜手艺、动作词表、时间契约、搭建、验收、声音
skills/motion-mode/directions/        23 张 style 牌、96 张 recipe 牌、catalog.json、INDEX.md
skills/motion-mode/scripts/           motion.mjs（目录 + plan 校验）、render.mjs（CDP → ffmpeg）
skills/motion-mode/examples/          一条做完的片子
skills/motion-library/cards/          104 张 OpenMotion 创意方向卡（原样）
skills/motion-library/scripts/        library.mjs —— list / grep / show
skills/openmotion-vendor/scripts/     fetch-openmotion.mjs —— 拉完整上游
licenses/Apache-2.0.txt               上游许可证原文
```

## 出处与许可

方向牌改编自 **OpenMotion**（Apache-2.0）：它的 style 库、recipe 库与导演笔记。
从 OpenMotion 的说明文字改编而来的 references 同样是 Apache-2.0；为这个预设新写的部分（patch、skill 自己的正文、两个脚本、图标、locale、示例短片）为 MIT。
详见 [ATTRIBUTION.md](ATTRIBUTION.md) 与 [LICENSE](LICENSE)。

牌名描述的是**审美参考**，不授予商标许可：某条片子要公开带上品牌名、logo 或整体视觉，
在交接里说清楚，别默认许可覆盖了它。
