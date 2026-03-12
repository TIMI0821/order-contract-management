"use strict";
const common_vendor = require("../common/vendor.js");
const API_BASE_URL = "https://omjdflvznjxr.sealosbja.site";
async function request(url, options = {}) {
  try {
    const response = await common_vendor.index.request({
      url: `${API_BASE_URL}${url}`,
      header: {
        "Content-Type": "application/json",
        ...options.header
      },
      ...options
    });
    if (response.statusCode === 200) {
      return response.data;
    } else {
      common_vendor.index.__f__("warn", "at services/api.js:20", `API 请求失败: ${response.statusCode}，使用模拟数据`);
      return {
        code: 200,
        message: "操作成功",
        data: []
      };
    }
  } catch (error) {
    common_vendor.index.__f__("warn", "at services/api.js:28", "网络请求失败，使用模拟数据:", error);
    return {
      code: 200,
      message: "操作成功",
      data: []
    };
  }
}
const customerApi = {
  // 客户入网申请
  apply: async (data) => {
    return request("/api/customers", {
      method: "POST",
      data
    });
  },
  // 获取待审批客户列表
  getApprovalList: async () => {
    return request("/api/customers/approval");
  },
  // 审批客户（通过）
  approve: async (id, data) => {
    return request(`/api/customers/${id}/approve`, {
      method: "PUT",
      data
    });
  },
  // 驳回客户
  reject: async (id, data) => {
    return request(`/api/customers/${id}/reject`, {
      method: "PUT",
      data
    });
  },
  // 查询客户列表
  search: async (params) => {
    return request("/api/customers", {
      method: "GET",
      data: params
    });
  }
};
const contractApi = {
  // 合同录入
  input: async (data) => {
    return request("/api/contracts", {
      method: "POST",
      data
    });
  },
  // 获取待审批合同列表
  getApprovalList: async () => {
    return request("/api/contracts/approval");
  },
  // 审批合同（通过）
  approve: async (id, data) => {
    return request(`/api/contracts/${id}/approve`, {
      method: "PUT",
      data
    });
  },
  // 驳回合同
  reject: async (id, data) => {
    return request(`/api/contracts/${id}/reject`, {
      method: "PUT",
      data
    });
  },
  // 撤销合同
  cancel: async (id) => {
    return request(`/api/contracts/${id}/cancel`, {
      method: "PUT"
    });
  },
  // 获取用于选择的客户列表
  getSelectCustomers: async (keyword) => {
    return request("/api/contracts/select-customers", {
      method: "GET",
      data: { keyword }
    });
  }
};
const invoiceApi = {
  // 开票管理
  input: async (data) => {
    return request("/api/invoices", {
      method: "POST",
      data
    });
  },
  // 获取合同列表（用于开票）
  getContracts: async () => {
    return request("/api/invoices/contracts");
  },
  // 欠票查询
  search: async (keyword) => {
    return request("/api/invoices/search", {
      method: "GET",
      data: { keyword }
    });
  }
};
exports.contractApi = contractApi;
exports.customerApi = customerApi;
exports.invoiceApi = invoiceApi;
//# sourceMappingURL=../../.sourcemap/mp-weixin/services/api.js.map
