# HELP 查询

[DataTunnel](https://github.com/melin/datatunnel/blob/4f07b24aa15ff070546bda3cedbc3118adfb6b86/README.md) › [手册](../index.md) › HELP 查询

在启用扩展的 Spark 会话查询。将 SOURCE 改为 SINK 查看目标方向。

## 语法

```text
DATATUNNEL HELP SOURCE('服务')
```

## [示例](https://github.com/melin/datatunnel/blob/4f07b24aa15ff070546bda3cedbc3118adfb6b86/examples/sql/help.sql)

<!-- GENERATED:examples/sql/help.sql:BEGIN -->
```sql
DATATUNNEL HELP SOURCE('hive')
```
<!-- GENERATED:examples/sql/help.sql:END -->

## 结果与限制

返回方向和参数信息。老插件可能仅有 Bean 描述，HELP 不保证有驱动或目标可达。

---

[SQL 目录](index.md) · [错误处理](../user-guide/troubleshooting.md)
