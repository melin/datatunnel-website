# Kafka → Hive 的边界

[DataTunnel](https://github.com/melin/datatunnel/blob/4f07b24aa15ff070546bda3cedbc3118adfb6b86/README.md) › [手册](../index.md) › Kafka → Hive 的边界

## 准备

只做语法检查。Kafka 源当前分派不包含 Hive，不能将这条语句提交为生产作业。

## [作业文件](https://github.com/melin/datatunnel/blob/4f07b24aa15ff070546bda3cedbc3118adfb6b86/examples/sql/kafka-to-hive.sql)

<!-- GENERATED:examples/sql/kafka-to-hive.sql:BEGIN -->
```sql
DATATUNNEL
SOURCE('kafka') OPTIONS (
    servers = 'broker.invalid:9092',
    subscribe = 'demo',
    format = 'text',
    checkpointLocation = 'hdfs:///demo/checkpoint/'
)

SINK('hive') OPTIONS (
    databaseName = 'demo',
    tableName = 'orders_stage',
    writeMode = 'APPEND'
)
```
<!-- GENERATED:examples/sql/kafka-to-hive.sql:END -->

## 运行与验收

仅已解析，执行不支持。预期执行会拒绝该目标。需要落仓时由独立系统先形成已核对的批文件，再用文件源读入 Hive。不能继承 Kafka 位点保证。

---

[示例目录](index.md) · [部署](../deployment/index.md)
