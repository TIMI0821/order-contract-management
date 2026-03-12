# 后端接口对接文档

## 1. 接口概述

本接口文档描述了后端服务提供的所有 API 接口，包括客户管理、合同管理和发票管理功能。所有接口均遵循 RESTful 设计规范，使用统一的响应格式。

**API 根地址**：`https://omjdflvznjxr.sealosbja.site/`

## 2. 通用响应格式

所有接口的响应格式统一为：

```json
{
  "code": 200,
  "message": "操作成功",
  "data": {}
}
```

- **code**：状态码，200 表示成功，其他值表示错误
- **message**：响应消息
- **data**：响应数据，根据具体接口返回不同的数据结构

## 3. 客户管理接口

### 3.1 客户入网申请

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
- **成功返回**：
  ```json
  {
    "code": 200,
    "message": "申请成功",
    "data": {
      "_id": "60c72b2f9b1d8c001c8e4e7a",
      "customerName": "客户名称",
      "customerShortName": "客户简称",
      "industry": "行业",
      "customerType": "客户类型",
      "contactPerson": "联系人",
      "contactPhone": "联系电话",
      "customerAddress": "客户地址",
      "status": "待审批",
      "createdAt": "2023-06-14T08:00:00.000Z",
      "updatedAt": "2023-06-14T08:00:00.000Z"
    }
  }
  ```
- **失败返回**：
  ```json
  {
    "code": 500,
    "message": "服务器错误",
    "data": null
  }
  ```

### 3.2 获取待审批客户列表

- **接口路径**：`GET /api/customers/approval`
- **请求方法**：GET
- **成功返回**：
  ```json
  {
    "code": 200,
    "message": "获取成功",
    "data": [
      {
        "_id": "60c72b2f9b1d8c001c8e4e7a",
        "customerName": "客户名称",
        "customerShortName": "客户简称",
        "industry": "行业",
        "customerType": "客户类型",
        "contactPerson": "联系人",
        "contactPhone": "联系电话",
        "customerAddress": "客户地址",
        "status": "待审批",
        "createdAt": "2023-06-14T08:00:00.000Z",
        "updatedAt": "2023-06-14T08:00:00.000Z"
      }
    ]
  }
  ```
- **失败返回**：
  ```json
  {
    "code": 500,
    "message": "服务器错误",
    "data": null
  }
  ```

### 3.3 审批客户（通过）

- **接口路径**：`PUT /api/customers/{id}/approve`
- **请求方法**：PUT
- **请求体**：
  ```json
  {
    "remark": "审批备注"
  }
  ```
- **成功返回**：
  ```json
  {
    "code": 200,
    "message": "审批通过",
    "data": {
      "id": "60c72b2f9b1d8c001c8e4e7a",
      "status": "已通过"
    }
  }
  ```
- **失败返回**：
  ```json
  {
    "code": 404,
    "message": "客户不存在",
    "data": null
  }
  ```
  或
  ```json
  {
    "code": 500,
    "message": "服务器错误",
    "data": null
  }
  ```

### 3.4 驳回客户

- **接口路径**：`PUT /api/customers/{id}/reject`
- **请求方法**：PUT
- **请求体**：
  ```json
  {
    "remark": "审批备注"
  }
  ```
- **成功返回**：
  ```json
  {
    "code": 200,
    "message": "已驳回",
    "data": {
      "id": "60c72b2f9b1d8c001c8e4e7a",
      "status": "已驳回"
    }
  }
  ```
- **失败返回**：
  ```json
  {
    "code": 404,
    "message": "客户不存在",
    "data": null
  }
  ```
  或
  ```json
  {
    "code": 500,
    "message": "服务器错误",
    "data": null
  }
  ```

### 3.5 查询客户列表

- **接口路径**：`GET /api/customers`
- **请求方法**：GET
- **请求参数**：
  - `customerName`：客户名称（可选）
  - `customerShortName`：客户简称（可选）
  - `industry`：行业（可选）
  - `customerType`：客户类型（可选）
  - `contactPerson`：联系人（可选）
  - `contactPhone`：联系电话（可选）
  - `customerAddress`：客户地址（可选）
- **成功返回**：
  ```json
  {
    "code": 200,
    "message": "查询成功",
    "data": [
      {
        "_id": "60c72b2f9b1d8c001c8e4e7a",
        "customerName": "客户名称",
        "customerShortName": "客户简称",
        "industry": "行业",
        "customerType": "客户类型",
        "contactPerson": "联系人",
        "contactPhone": "联系电话",
        "customerAddress": "客户地址",
        "status": "已通过",
        "createdAt": "2023-06-14T08:00:00.000Z",
        "updatedAt": "2023-06-14T08:00:00.000Z"
      }
    ]
  }
  ```
- **失败返回**：
  ```json
  {
    "code": 500,
    "message": "服务器错误",
    "data": null
  }
  ```

## 4. 合同管理接口

### 4.1 合同录入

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
- **成功返回**：
  ```json
  {
    "code": 200,
    "message": "提交成功",
    "data": {
      "_id": "60c72b2f9b1d8c001c8e4e7b",
      "contractNumber": "C202412001",
      "contractName": "合同名称",
      "signDate": "2024-12-01T00:00:00.000Z",
      "deliveryDate": "2024-12-15T00:00:00.000Z",
      "contractType": "产品销售合同",
      "contractAmount": 100000,
      "customerName": "客户名称",
      "status": "待审批",
      "createdAt": "2023-06-14T08:00:00.000Z",
      "updatedAt": "2023-06-14T08:00:00.000Z"
    }
  }
  ```
- **失败返回**：
  ```json
  {
    "code": 500,
    "message": "服务器错误",
    "data": null
  }
  ```

### 4.2 获取待审批合同列表

- **接口路径**：`GET /api/contracts/approval`
- **请求方法**：GET
- **成功返回**：
  ```json
  {
    "code": 200,
    "message": "获取成功",
    "data": [
      {
        "_id": "60c72b2f9b1d8c001c8e4e7b",
        "contractNumber": "C202412001",
        "contractName": "合同名称",
        "signDate": "2024-12-01T00:00:00.000Z",
        "deliveryDate": "2024-12-15T00:00:00.000Z",
        "contractType": "产品销售合同",
        "contractAmount": 100000,
        "customerName": "客户名称",
        "status": "待审批",
        "createdAt": "2023-06-14T08:00:00.000Z",
        "updatedAt": "2023-06-14T08:00:00.000Z"
      }
    ]
  }
  ```
- **失败返回**：
  ```json
  {
    "code": 500,
    "message": "服务器错误",
    "data": null
  }
  ```

### 4.3 审批合同（通过）

- **接口路径**：`PUT /api/contracts/{id}/approve`
- **请求方法**：PUT
- **请求体**：
  ```json
  {
    "remark": "审批备注"
  }
  ```
- **成功返回**：
  ```json
  {
    "code": 200,
    "message": "审核通过",
    "data": {
      "id": "60c72b2f9b1d8c001c8e4e7b",
      "status": "已通过"
    }
  }
  ```
- **失败返回**：
  ```json
  {
    "code": 404,
    "message": "合同不存在",
    "data": null
  }
  ```
  或
  ```json
  {
    "code": 500,
    "message": "服务器错误",
    "data": null
  }
  ```

### 4.4 驳回合同

- **接口路径**：`PUT /api/contracts/{id}/reject`
- **请求方法**：PUT
- **请求体**：
  ```json
  {
    "remark": "审批备注"
  }
  ```
- **成功返回**：
  ```json
  {
    "code": 200,
    "message": "已驳回",
    "data": {
      "id": "60c72b2f9b1d8c001c8e4e7b",
      "status": "已驳回"
    }
  }
  ```
- **失败返回**：
  ```json
  {
    "code": 404,
    "message": "合同不存在",
    "data": null
  }
  ```
  或
  ```json
  {
    "code": 500,
    "message": "服务器错误",
    "data": null
  }
  ```

### 4.5 撤销合同

- **接口路径**：`PUT /api/contracts/{id}/cancel`
- **请求方法**：PUT
- **成功返回**：
  ```json
  {
    "code": 200,
    "message": "已撤销",
    "data": {
      "id": "60c72b2f9b1d8c001c8e4e7b",
      "status": "已撤销"
    }
  }
  ```
- **失败返回**：
  ```json
  {
    "code": 404,
    "message": "合同不存在",
    "data": null
  }
  ```
  或
  ```json
  {
    "code": 500,
    "message": "服务器错误",
    "data": null
  }
  ```

### 4.6 获取用于选择的客户列表

- **接口路径**：`GET /api/contracts/select-customers`
- **请求方法**：GET
- **请求参数**：
  - `keyword`：搜索关键词（客户名称或简称，可选）
- **成功返回**：
  ```json
  {
    "code": 200,
    "message": "获取成功",
    "data": [
      {
        "_id": "60c72b2f9b1d8c001c8e4e7a",
        "customerName": "客户名称",
        "customerShortName": "客户简称",
        "industry": "行业",
        "customerType": "客户类型",
        "contactPerson": "联系人",
        "contactPhone": "联系电话",
        "customerAddress": "客户地址",
        "status": "已通过",
        "createdAt": "2023-06-14T08:00:00.000Z",
        "updatedAt": "2023-06-14T08:00:00.000Z"
      }
    ]
  }
  ```
- **失败返回**：
  ```json
  {
    "code": 500,
    "message": "服务器错误",
    "data": null
  }
  ```

## 5. 发票管理接口

### 5.1 开票管理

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
- **成功返回**：
  ```json
  {
    "code": 200,
    "message": "提交成功",
    "data": {
      "_id": "60c72b2f9b1d8c001c8e4e7c",
      "contractNumber": "C202412001",
      "invoiceAmount": 50000,
      "invoiceDate": "2024-12-10T00:00:00.000Z",
      "createdAt": "2023-06-14T08:00:00.000Z",
      "updatedAt": "2023-06-14T08:00:00.000Z"
    }
  }
  ```
- **失败返回**：
  ```json
  {
    "code": 404,
    "message": "合同不存在",
    "data": null
  }
  ```
  或
  ```json
  {
    "code": 500,
    "message": "服务器错误",
    "data": null
  }
  ```

### 5.2 获取合同列表（用于开票）

- **接口路径**：`GET /api/invoices/contracts`
- **请求方法**：GET
- **成功返回**：
  ```json
  {
    "code": 200,
    "message": "获取成功",
    "data": [
      {
        "contractNumber": "C202412001",
        "contractName": "产品销售合同",
        "contractAmount": 100000,
        "invoicedAmount": 50000
      }
    ]
  }
  ```
- **失败返回**：
  ```json
  {
    "code": 500,
    "message": "服务器错误",
    "data": null
  }
  ```

### 5.3 欠票查询

- **接口路径**：`GET /api/invoices/search`
- **请求方法**：GET
- **请求参数**：
  - `keyword`：搜索关键词（合同编号或合同名称，可选）
- **成功返回**：
  ```json
  {
    "code": 200,
    "message": "查询成功",
    "data": [
      {
        "contractNumber": "C202412001",
        "contractName": "产品销售合同",
        "contractAmount": 100000,
        "invoicedAmount": 50000,
        "uninvoicedAmount": 50000,
        "status": "部分开票"
      }
    ]
  }
  ```
- **失败返回**：
  ```json
  {
    "code": 500,
    "message": "服务器错误",
    "data": null
  }
  ```

## 6. 错误码说明

| 错误码 | 描述 |
| :--- | :--- |
| 200 | 操作成功 |
| 404 | 资源不存在 |
| 500 | 服务器错误 |

## 7. 接口调用示例

### 7.1 客户入网申请

```bash
curl -X POST https://omjdflvznjxr.sealosbja.site/api/customers \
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

### 7.2 合同录入

```bash
curl -X POST https://omjdflvznjxr.sealosbja.site/api/contracts \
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

### 7.3 开票管理

```bash
curl -X POST https://omjdflvznjxr.sealosbja.site/api/invoices \
  -H "Content-Type: application/json" \
  -d '{
    "contractNumber": "C202412001",
    "invoiceAmount": "50000",
    "invoiceDate": "2024-12-10"
  }'
```

### 7.4 欠票查询

```bash
curl -X GET "https://omjdflvznjxr.sealosbja.site/api/invoices/search?keyword=产品"
```

## 8. 注意事项

1. 所有日期字段均使用 ISO 8601 格式（如：2024-12-01T00:00:00.000Z）
2. 金额字段在请求体中为字符串，在响应中为数字类型
3. 所有查询参数支持模糊搜索（不区分大小写）
4. 合同编号由系统自动生成，格式为：C{年份}{月份}{三位随机数}
5. 客户状态包括：待审批、已通过、已驳回
6. 合同状态包括：待审批、已通过、已驳回、已撤销
7. 发票状态包括：未开票、部分开票、已全开

本接口文档涵盖了所有后端接口的详细信息，前端开发人员可以根据此文档进行接口对接。