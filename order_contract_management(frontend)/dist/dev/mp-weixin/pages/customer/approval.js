"use strict";
const common_vendor = require("../../common/vendor.js");
const services_api = require("../../services/api.js");
const _sfc_main = {
  data() {
    return {
      approvalList: [],
      loading: false
    };
  },
  mounted() {
    this.getApprovalList();
  },
  methods: {
    getStatusClass(status) {
      const statusMap = {
        "待审批": "pending",
        "已通过": "approved",
        "已驳回": "rejected"
      };
      return statusMap[status] || "unknown";
    },
    async getApprovalList() {
      try {
        this.loading = true;
        const result = await services_api.customerApi.getApprovalList();
        this.approvalList = result.data || [];
      } catch (error) {
        common_vendor.index.__f__("error", "at pages/customer/approval.vue:75", "获取待审批客户列表失败:", error);
      } finally {
        this.loading = false;
      }
    },
    async approve(item) {
      if (!item.remark) {
        common_vendor.index.showToast({
          title: "请填写审批备注",
          icon: "none"
        });
        return;
      }
      try {
        this.loading = true;
        const result = await services_api.customerApi.approve(item._id, { remark: item.remark });
        common_vendor.index.showToast({
          title: result.message || "审批通过",
          icon: "success"
        });
        this.getApprovalList();
      } catch (error) {
        common_vendor.index.__f__("error", "at pages/customer/approval.vue:99", "审批通过失败:", error);
      } finally {
        this.loading = false;
      }
    },
    async reject(item) {
      if (!item.remark) {
        common_vendor.index.showToast({
          title: "请填写审批备注",
          icon: "none"
        });
        return;
      }
      try {
        this.loading = true;
        const result = await services_api.customerApi.reject(item._id, { remark: item.remark });
        common_vendor.index.showToast({
          title: result.message || "审批驳回",
          icon: "success"
        });
        this.getApprovalList();
      } catch (error) {
        common_vendor.index.__f__("error", "at pages/customer/approval.vue:123", "审批驳回失败:", error);
      } finally {
        this.loading = false;
      }
    }
  }
};
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return {
    a: common_vendor.f($data.approvalList, (item, index, i0) => {
      return common_vendor.e({
        a: common_vendor.t(item.customerName),
        b: common_vendor.t(item.status),
        c: common_vendor.n(`status-${this.getStatusClass(item.status)}`),
        d: common_vendor.t(item.customerShortName),
        e: common_vendor.t(item.industry),
        f: common_vendor.t(item.customerType),
        g: common_vendor.t(item.contactPerson),
        h: common_vendor.t(item.contactPhone),
        i: common_vendor.t(item.customerAddress),
        j: item.status === "待审批"
      }, item.status === "待审批" ? {
        k: item.remark,
        l: common_vendor.o(($event) => item.remark = $event.detail.value, index),
        m: common_vendor.o(($event) => $options.approve(item), index),
        n: common_vendor.o(($event) => $options.reject(item), index)
      } : {}, {
        o: index
      });
    })
  };
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/customer/approval.js.map
