# Track A：dxfOut → ODA 可读

最后编辑时间：2026-10-13 23:20

## 复现（已确认）

空库最小 `LINE`+`CIRCLE`，直接 `db.dxfOut(..., 'AC1024')`：

- ODA 失败：`Duplicate or invalid handle` + `AcDbBlockTableRecord can't be cast to AcDbDictionary`
- 另有 `$CETRANSPARENCY` 等未知头变量警告
- `$HANDSEED` 常为 `1`，与实体句柄不一致

经 `acapNormalizeDxfForAutoCad2010` 后再 ODA → **成功**（本机 ODA 26.4.0）。

真实工序图 DXF 读入后再 `dxfOut`：raw/norm 均可被 ODA 消费（不能代替最小用例回归）。

## 范围

只修/验证句柄与表结构兼容；不混 DIMENSION/HATCH。

## 跑法

见同目录 `run-min-repro.mjs`（依赖已构建的 `cad-simple-viewer` lib + 本机 `@mlightcad/data-model` 或 Hub bridge）。
