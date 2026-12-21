# OPTIONS 参数

[DataTunnel](https://github.com/melin/datatunnel/blob/4f07b24aa15ff070546bda3cedbc3118adfb6b86/README.md) › [手册](../index.md) › OPTIONS 参数

字符串加引号，数字和布尔值使用对应类型，数组保持次序。键必须取自当前方向的参数表，语法中的 count、flag 仅示意类型。

## 语法

```text
OPTIONS (
    key = 'text',
    count = 10,
    flag = true,
    columns = ['id', 'amount']
)
```

## [示例](https://github.com/melin/datatunnel/blob/4f07b24aa15ff070546bda3cedbc3118adfb6b86/examples/sql/quick-start.sql)

<!-- GENERATED:examples/sql/quick-start.sql:BEGIN -->
```sql
WITH orders AS (
    SELECT
        1 AS id,
        10.20 AS amount
)
DATATUNNEL
SOURCE('spark') OPTIONS (
    tableName = 'orders',
    columns = ['*']
)

SINK('log') OPTIONS (numRows = 10)
```
<!-- GENERATED:examples/sql/quick-start.sql:END -->

## 结果与限制

示例最多展示 10 行。解析成功仍需检查 Bean 校验和默认值，避免重复键。

---

[SQL 目录](index.md) · [错误处理](../user-guide/troubleshooting.md)
