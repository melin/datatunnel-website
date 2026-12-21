# SINK 写入

[DataTunnel](https://github.com/melin/datatunnel/blob/4f07b24aa15ff070546bda3cedbc3118adfb6b86/README.md) › [手册](../index.md) › SINK 写入

明确目标及写入模式，使用空的隔离表。Hive 默认覆盖，示例显式指定追加。

## 语法

```text
SINK('服务') OPTIONS (键 = 值,...)
```

## [示例](https://github.com/melin/datatunnel/blob/4f07b24aa15ff070546bda3cedbc3118adfb6b86/examples/sql/hive/sink.sql)

<!-- GENERATED:examples/sql/hive/sink.sql:BEGIN -->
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

SINK('hive') OPTIONS (
    databaseName = 'demo',
    tableName = 'orders_stage',
    writeMode = 'APPEND'
)
```
<!-- GENERATED:examples/sql/hive/sink.sql:END -->

## 结果与限制

预期新增一行。目标列数不一致时停止，不要改成覆盖重试。

---

[SQL 目录](index.md) · [错误处理](../user-guide/troubleshooting.md)
