# 从源码构建

在独立工作目录中检出 [3.5 版源码](https://github.com/melin/datatunnel/tree/340a22d634f1a0db58933cf13976cbcdcc2d2fb5)，使用 JDK 11 和 Maven。

## 选择构建环境

按集群选择一个命令。历史打包命令会格式化源码并跳过测试，建议在干净副本中使用。

```bash
# Hadoop 3
mvn clean spotless:apply package -DlibScope=provided -Dmaven.test.skip=true -Phadoop3

# CDH 6
mvn clean spotless:apply package -DlibScope=provided -Dmaven.test.skip=true -Pcdh6
```

## 加载 SQL 扩展

解压 `assembly/target/` 下的发行包，在独立 Spark 环境中将包内 JAR 复制到 `$SPARK_HOME/jars`。在 Spark 默认配置中设置以下扩展，已有其他扩展时请先核对加载顺序。

```properties
spark.sql.extensions com.superior.datatunnel.core.DataTunnelExtensions
```

接下来可查阅 [JDBC 参数](../connectors/jdbc.md)。
