# Track A / Issue #1 复现笔记

最后编辑时间：2026-10-13 23:15

Issue：[#1 dxfOut: produce ODA-readable DXF](https://github.com/OuroborosNo2/webcad-standalone/issues/1)  
分支：`fix/dxfout-oda-readable`  
ODA：`D:\ODAFileConverter 26.4.0\ODAFileConverter.exe`（ACAD2010 / DWG）

---

## 结论（一句话）

**裸 `dxfOut` 失败；经 `acapNormalizeDxfForAutoCad2010` 后 ODA 转 DWG 成功。**

| 路径 | ODA → ACAD2010 DWG | 说明 |
|------|-------------------|------|
| `db.dxfOut(undefined, 6, 'AC1024')` 原样 | **失败** | 仅产出 `.err`，无 `.dwg` |
| 同上 + `acapNormalizeDxfForAutoCad2010` | **成功** | 生成 `drawing.dwg`（约 13.8 KB） |

进程 `exitCode` 在失败时仍可能为 `0`；必须以是否产出 `.dwg` / `.err` 内容为准（与 Hub `oda_convert.py` 行为一致）。

---

## 复现步骤

1. 空库追加最小 `LINE` + `CIRCLE`（`tools/create-sample.mjs` / `packages/cad-simple-viewer/__tests__/fixtures/dxfout-oda/run-min-repro.mjs` 同类）。
2. `raw = String(db.dxfOut(undefined, 6, 'AC1024'))` 写 DXF。
3. ODA 命令（与 Hub `oda_convert.py` 对齐）：

```text
ODAFileConverter.exe <inputDir> <outputDir> ACAD2010 DWG 0 1 *.DXF
```

4. 失败后再对同一 `raw` 做 `acapNormalizeDxfForAutoCad2010`，重复步骤 3。

本机完整带 ODA 的脚本（未入库产物目录 `_tmp_pack/issue1_repro/`）：

```text
node --experimental-strip-types tools/_repro_issue1_dxfout_oda.mjs
```

---

## 失败原文（raw `.err`）

```text
ODA Warning: Database header: Unknown System Variable $CETRANSPARENCY
ODA Warning: Database header: Unknown System Variable $CMLEADERSTYLE
ODA Warning: Database header: Unknown System Variable $HPCOLOR
ODA Warning: Database header: Unknown System Variable $HPLAYER
ODA Warning: Database header: Unknown System Variable $HPTRANSPARENCY
ODA Warning: Duplicate or invalid handle 25
OdError thrown during readFile of drawing ".../input/drawing.dxf" :
  Object of class AcDbBlockTableRecord can't be cast to AcDbDictionary.
```

`stderr` / `stdout` 为空；错误写在输出目录的 `drawing.dwg.err`。

---

## 观测数据（本机一次跑）

| 项 | raw | normalized |
|----|-----|------------|
| 字节 | 4289 | 4539 |
| `$HANDSEED` | `1`（可疑） | `2D` |
| 句柄总数 / 唯一 / 重复 | 34 / 32 / **2** | 38 / 37 / 1 |
| ODA 输出 | `drawing.dwg.err` | `drawing.dwg` |

实体：`LINE (0,0)-(80,0)`、`CIRCLE (40,25) r=12`，版本 `AC1024`。

---

## 与现有代码的关系

- 导出主路径（`AcApDxfConvertor` / `AcApWebCadAdapter`）**已经**走 `acapNormalizeDxfForAutoCad2010`，故 UI/API 导出再 ODA 通常可过。
- Issue #1 契约要求的是 **裸 `dxfOut` 本身**即可被 ODA 读；当前根因仍在 `@mlightcad/data-model` 序列化（`$HANDSEED`、重复/无效句柄、表对象类型错位）。
- `ExportCompat` 是有效**规避**，不是 `dxfOut` 根治。根治应落在 data-model 句柄分配 / 符号表写出；本仓侧已有 HANDSEED 回归测：`AcApDxfOdaReadable.spec.ts`。

---

## 不提交项

- `_tmp_pack/` 下的 DXF/DWG/JSON 产物（本地临时）
- 禁止 push `origin`（SirCesium）；仅 `working`（OuroborosNo2）
