# EXPLAIN 解释

[DataTunnel](https://github.com/melin/datatunnel/blob/4f07b24aa15ff070546bda3cedbc3118adfb6b86/README.md) › [手册](../index.md) › EXPLAIN 解释

已绑定会话的只读入口，与 VALIDATE 共用检查。CLI 用 explain 配合原始 Job 文件。

## 语法

```text
EXPLAIN DATATUNNEL OPTIONS (...)

SOURCE(...) OPTIONS (...)

SINK(...) OPTIONS (...)
```

## [示例](https://github.com/melin/datatunnel/blob/4f07b24aa15ff070546bda3cedbc3118adfb6b86/examples/sql/explain.sql)

<!-- GENERATED:examples/sql/explain.sql:BEGIN -->
```sql
EXPLAIN DATATUNNEL OPTIONS (
    jobId = 'orders',
    maxRetries = 0
)

SOURCE('h2') OPTIONS (
    datasource = 'crm',
    tableName = 'orders',
    syncMode = 'FULL',
    columns = ['id', 'amount']
)

SINK('h2') OPTIONS (
    datasource = 'crm',
    tableName = 'orders_stage',
    writeMode = 'APPEND',
    columns = ['id', 'amount']
);
```
<!-- GENERATED:examples/sql/explain.sql:END -->

## 结果与限制

查看 FULL、APPEND 和并行度。连接缺失时先查绑定。这里的计划不提供数据库执行成本。

---

[SQL 目录](index.md) · [错误处理](../user-guide/troubleshooting.md)
