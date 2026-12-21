# 列映射

[DataTunnel](https://github.com/melin/datatunnel/blob/4f07b24aa15ff070546bda3cedbc3118adfb6b86/README.md) › [手册](../index.md) › 列映射

Connector SQL 两端显式列表按位置映射，源星号加目标显式列时核实名称和顺序，目标星号沿用投影。转换时可先起别名。

## 语法

```text
OPTIONS (columns = ['id', 'amount'])
```

## [示例](https://github.com/melin/datatunnel/blob/4f07b24aa15ff070546bda3cedbc3118adfb6b86/examples/sql/mysql-to-postgresql.sql)

<!-- GENERATED:examples/sql/mysql-to-postgresql.sql:BEGIN -->
```sql
DATATUNNEL
SOURCE('mysql') OPTIONS (
    jdbcUrl = '${DT_JDBC_URL}',
    username = '${DT_USER}',
    password = '${DT_PASSWORD}',
    databaseName = 'demo',
    tableName = 'orders',
    columns = ['id', 'amount']
)

SINK('postgresql') OPTIONS (
    jdbcUrl = '${DT_JDBC_URL}',
    username = '${DT_USER}',
    password = '${DT_PASSWORD}',
    databaseName = 'demo',
    tableName = 'orders_stage',
    columns = ['id', 'amount'],
    writeMode = 'APPEND'
)
```
<!-- GENERATED:examples/sql/mysql-to-postgresql.sql:END -->

## 结果与限制

按 id 对账并检查金额。不要依赖 SELECT * 的演进顺序。Job SQL 要求两端列表相同，不能用星号。

---

[SQL 目录](index.md) · [错误处理](../user-guide/troubleshooting.md)
