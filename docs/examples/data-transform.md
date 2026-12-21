# 金额转分

[DataTunnel](https://github.com/melin/datatunnel/blob/4f07b24aa15ff070546bda3cedbc3118adfb6b86/README.md) › [手册](../index.md) › 金额转分

## 准备

样例自带一行订单，无需数据库。

## [作业文件](https://github.com/melin/datatunnel/blob/4f07b24aa15ff070546bda3cedbc3118adfb6b86/examples/sql/data-transform.sql)

<!-- GENERATED:examples/sql/data-transform.sql:BEGIN -->
```sql
WITH orders AS (
    SELECT
        1 AS id,
        10.20 AS amount
)
DATATUNNEL
SOURCE('spark') OPTIONS (
    tableName = 'orders',
    columns = ['*'],
    sourceTempView = 'raw_orders'
)

TRANSFORM = "SELECT id, amount * 100 AS cents FROM raw_orders"

SINK('log') OPTIONS (numRows = 10)
```
<!-- GENERATED:examples/sql/data-transform.sql:END -->

## 运行与验收

在展开目录运行 `bin/datatunnel sql -f examples/sql/data-transform.sql`，核对 id=1、cents=1020.00。

---

[示例目录](index.md) · [部署](../deployment/index.md)
