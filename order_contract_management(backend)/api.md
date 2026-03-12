# 后端接口设计文档
这是一个基于nodejs的后端项目，数据库连接方式是：mongodb://root:knt7rvvq@test-db-mongodb.ns-w65ms09s.svc:27017
## 1. 接口概述

根据前端项目的功能需求，设计以下后端接口，支持客户管理、合同管理、发票管理和欠票查询功能。

## 2. 客户管理接口

### 2.1 客户入网申请
- **接口路径**：`POST /api/customers`
- **请求方法**：POST
- **请求体**：
  ```json
  {
    "customerName": "客户名称",
    "customerShortName": "客户简称",
    "industry": "行业",
    "customerType": "客户类型",
    "contactPerson": "联系人",
    "contactPhone": "联系电话",
    "customerAddress": "客户地址"
  }
  ```
- **响应**：
  ```json
  {
    "code": 200,
    "message": "申请成功",
    "data": {
      "id": 1,
      "customerName": "客户名称",
      "customerShortName": "客户简称",
      "industry": "行业",
      "customerType": "客户类型",
      "contactPerson": "联系人",
      "contactPhone": "联系电话",
      "customerAddress": "客户地址",
      "status": "待审批"
    }
  }
  ```

### 2.2 获取待审批客户列表
- **接口路径**：`GET /api/customers/approval`
- **请求方法**：GET
- **响应**：
  ```json
  {
    "code": 200,
    "message": "获取成功",
    "data": [
      {
        "id": 1,
        "customerName": "客户名称",
        "customerShortName": "客户简称",
        "industry": "行业",
        "customerType": "客户类型",
        "contactPerson": "联系人",
        "contactPhone": "联系电话",
        "customerAddress": "客户地址",
        "status": "待审批"
      }
    ]
  }
  ```

### 2.3 审批客户（通过）
- **接口路径**：`PUT /api/customers/{id}/approve`
- **请求方法**：PUT
- **请求体**：
  ```json
  {
    "remark": "审批备注"
  }
  ```
- **响应**：
  ```json
  {
    "code": 200,
    "message": "审批通过",
    "data": {
      "id": 1,
      "status": "已通过"
    }
  }
  ```

### 2.4 驳回客户
- **接口路径**：`PUT /api/customers/{id}/reject`
- **请求方法**：PUT
- **请求体**：
  ```json
  {
    "remark": "审批备注"
  }
  ```
- **响应**：
  ```json
  {
    "code": 200,
    "message": "已驳回",
    "data": {
      "id": 1,
      "status": "已驳回"
    }
  }
  ```

### 2.5 查询客户列表
- **接口路径**：`GET /api/customers`
- **请求方法**：GET
- **请求参数**：
  - customerName：客户名称
  - customerShortName：客户简称
  - industry：行业
  - customerType：客户类型
  - contactPerson：联系人
  - contactPhone：联系电话
  - customerAddress：客户地址
- **响应**：
  ```json
  {
    "code": 200,
    "message": "查询成功",
    "data": [
      {
        "id": 1,
        "customerName": "客户名称",
        "customerShortName": "客户简称",
        "industry": "行业",
        "customerType": "客户类型",
        "contactPerson": "联系人",
        "contactPhone": "联系电话",
        "customerAddress": "客户地址"
      }
    ]
  }
  ```

## 3. 合同管理接口

### 3.1 合同录入
- **接口路径**：`POST /api/contracts`
- **请求方法**：POST
- **请求体**：
  ```json
  {
    "contractName": "合同名称",
    "signDate": "2024-12-01",
    "deliveryDate": "2024-12-15",
    "contractType": "产品销售合同",
    "contractAmount": "100000",
    "customerName": "客户名称"
  }
  ```
- **响应**：
  ```json
  {
    "code": 200,
    "message": "提交成功",
    "data": {
      "id": 1,
      "contractNumber": "C202412001",
      "contractName": "合同名称",
      "signDate": "2024-12-01",
      "deliveryDate": "2024-12-15",
      "contractType": "产品销售合同",
      "contractAmount": "100000",
      "customerName": "客户名称",
      "status": "待审批"
    }
  }
  ```

### 3.2 获取待审批合同列表
- **接口路径**：`GET /api/contracts/approval`
- **请求方法**：GET
- **响应**：
  ```json
  {
    "code": 200,
    "message": "获取成功",
    "data": [
      {
        "id": 1,
        "contractNumber": "C202412001",
        "contractName": "合同名称",
        "signDate": "2024-12-01",
        "deliveryDate": "2024-12-15",
        "contractType": "产品销售合同",
        "contractAmount": "100000",
        "customerName": "客户名称",
        "status": "待审批"
      }
    ]
  }
  ```

### 3.3 审批合同（通过）
- **接口路径**：`PUT /api/contracts/{id}/approve`
- **请求方法**：PUT
- **请求体**：
  ```json
  {
    "remark": "审批备注"
  }
  ```
- **响应**：
  ```json
  {
    "code": 200,
    "message": "审核通过",
    "data": {
      "id": 1,
      "status": "已通过"
    }
  }
  ```

### 3.4 驳回合同
- **接口路径**：`PUT /api/contracts/{id}/reject`
- **请求方法**：PUT
- **请求体**：
  ```json
  {
    "remark": "审批备注"
  }
  ```
- **响应**：
  ```json
  {
    "code": 200,
    "message": "已驳回",
    "data": {
      "id": 1,
      "status": "已驳回"
    }
  }
  ```

### 3.5 撤销合同
- **接口路径**：`PUT /api/contracts/{id}/cancel`
- **请求方法**：PUT
- **响应**：
  ```json
  {
    "code": 200,
    "message": "已撤销",
    "data": {
      "id": 1,
      "status": "已撤销"
    }
  }
  ```

### 3.6 获取用于选择的客户列表
- **接口路径**：`GET /api/contracts/select-customers`
- **请求方法**：GET
- **请求参数**：
  - keyword：搜索关键词（客户名称或简称）
- **响应**：
  ```json
  {
    "code": 200,
    "message": "获取成功",
    "data": [
      {
        "customerName": "客户名称",
        "customerShortName": "客户简称",
        "industry": "行业",
        "customerType": "客户类型",
        "contactPerson": "联系人",
        "contactPhone": "联系电话",
        "customerAddress": "客户地址"
      }
    ]
  }
  ```

## 4. 发票管理接口

### 4.1 开票管理
- **接口路径**：`POST /api/invoices`
- **请求方法**：POST
- **请求体**：
  ```json
  {
    "contractNumber": "C202412001",
    "invoiceAmount": "50000",
    "invoiceDate": "2024-12-10"
  }
  ```
- **响应**：
  ```json
  {
    "code": 200,
    "message": "提交成功",
    "data": {
      "id": 1,
      "contractNumber": "C202412001",
      "invoiceAmount": "50000",
      "invoiceDate": "2024-12-10"
    }
  }
  ```

### 4.2 获取合同列表（用于开票）
- **接口路径**：`GET /api/invoices/contracts`
- **请求方法**：GET
- **响应**：
  ```json
  {
    "code": 200,
    "message": "获取成功",
    "data": [
      {
        "contractNumber": "C202412001",
        "contractName": "产品销售合同",
        "contractAmount": "100000",
        "invoicedAmount": "50000"
      }
    ]
  }
  ```

### 4.3 欠票查询
- **接口路径**：`GET /api/invoices/search`
- **请求方法**：GET
- **请求参数**：
  - keyword：搜索关键词（合同编号或合同名称）
- **响应**：
  ```json
  {
    "code": 200,
    "message": "查询成功",
    "data": [
      {
        "contractNumber": "C202412001",
        "contractName": "产品销售合同",
        "contractAmount": "100000",
        "invoicedAmount": "50000",
        "uninvoicedAmount": "50000",
        "status": "部分开票"
      }
    ]
  }
  ```

## 5. 通用响应格式

所有接口的响应格式统一为：

```json
{
  "code": 200,
  "message": "操作成功",
  "data": {}
}
```

- **code**：状态码，200表示成功，其他值表示错误
- **message**：响应消息
- **data**：响应数据，根据具体接口返回不同的数据结构

## 6. 数据库设计

### 6.1 客户表（customers）
| 字段名 | 数据类型 | 描述 |
| :--- | :--- | :--- |
| id | INT | 客户ID |
| customerName | VARCHAR(255) | 客户名称 |
| customerShortName | VARCHAR(100) | 客户简称 |
| industry | VARCHAR(100) | 行业 |
| customerType | VARCHAR(100) | 客户类型 |
| contactPerson | VARCHAR(100) | 联系人 |
| contactPhone | VARCHAR(20) | 联系电话 |
| customerAddress | VARCHAR(500) | 客户地址 |
| status | VARCHAR(20) | 状态（待审批/已通过/已驳回） |
| remark | TEXT | 审批备注 |
| createdAt | DATETIME | 创建时间 |
| updatedAt | DATETIME | 更新时间 |

### 6.2 合同表（contracts）
| 字段名 | 数据类型 | 描述 |
| :--- | :--- | :--- |
| id | INT | 合同ID |
| contractNumber | VARCHAR(50) | 合同编号 |
| contractName | VARCHAR(255) | 合同名称 |
| signDate | DATE | 签订日期 |
| deliveryDate | DATE | 交货日期 |
| contractType | VARCHAR(100) | 合同类型 |
| contractAmount | DECIMAL(10,2) | 合同金额 |
| customerName | VARCHAR(255) | 客户名称 |
| status | VARCHAR(20) | 状态（待审批/已通过/已驳回/已撤销） |
| remark | TEXT | 审批备注 |
| createdAt | DATETIME | 创建时间 |
| updatedAt | DATETIME | 更新时间 |

### 6.3 发票表（invoices）
| 字段名 | 数据类型 | 描述 |
| :--- | :--- | :--- |
| id | INT | 发票ID |
| contractNumber | VARCHAR(50) | 合同编号 |
| invoiceAmount | DECIMAL(10,2) | 开票金额 |
| invoiceDate | DATE | 开票日期 |
| createdAt | DATETIME | 创建时间 |
| updatedAt | DATETIME | 更新时间 |

## 7. 接口实现建议

1. **技术栈选择**：
   - 后端框架：可选择 Spring Boot、Express、Django 等
   - 数据库：MySQL、PostgreSQL 等
   - 认证：JWT 或 Session

2. **实现要点**：
   - 合同编号生成：根据合同类型和当前日期自动生成
   - 数据验证：对所有输入进行严格验证
   - 事务处理：确保数据一致性
   - 错误处理：统一错误响应格式
   - 日志记录：记录重要操作和错误信息

3. **性能优化**：
   - 数据库索引：对常用查询字段建立索引
   - 分页查询：对列表接口实现分页
   - 缓存：对频繁访问的数据进行缓存

## 8. 接口调用示例

### 8.1 客户入网申请
```bash
curl -X POST http://localhost:8080/api/customers \
  -H "Content-Type: application/json" \
  -d '{
    "customerName": "测试客户",
    "customerShortName": "测试",
    "industry": "信息技术",
    "customerType": "民营企业",
    "contactPerson": "张三",
    "contactPhone": "13800138001",
    "customerAddress": "北京市海淀区"
  }'
```

### 8.2 合同录入
```bash
curl -X POST http://localhost:8080/api/contracts \
  -H "Content-Type: application/json" \
  -d '{
    "contractName": "产品销售合同",
    "signDate": "2024-12-01",
    "deliveryDate": "2024-12-15",
    "contractType": "产品销售合同",
    "contractAmount": "100000",
    "customerName": "测试客户"
  }'
```

### 8.3 开票管理
```bash
curl -X POST http://localhost:8080/api/invoices \
  -H "Content-Type: application/json" \
  -d '{
    "contractNumber": "C202412001",
    "invoiceAmount": "50000",
    "invoiceDate": "2024-12-10"
  }'
```

### 8.4 欠票查询
```bash
curl -X GET http://localhost:8080/api/invoices/search?keyword=产品
```

以上接口设计文档涵盖了前端项目所需的所有后端功能，包括客户管理、合同管理、发票管理和欠票查询。后端开发人员可以根据此文档实现相应的接口，以支持前端项目的正常运行。