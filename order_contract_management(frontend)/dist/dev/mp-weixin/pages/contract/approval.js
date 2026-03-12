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
        "已驳回": "rejected",
        "已撤销": "cancelled"
      };
      return statusMap[status] || "unknown";
    },
    async getApprovalList() {
      try {
        this.loading = true;
        const result = await services_api.contractApi.getApprovalList();
        this.approvalList = result.data || [];
      } catch (error) {
        common_vendor.index.__f__("error", "at pages/contract/approval.vue:77", "获取待审批合同列表失败:", error);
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
        const result = await services_api.contractApi.approve(item._id, { remark: item.remark });
        common_vendor.index.showToast({
          title: result.message || "审核通过",
          icon: "success"
        });
        this.getApprovalList();
      } catch (error) {
        common_vendor.index.__f__("error", "at pages/contract/approval.vue:101", "审核通过失败:", error);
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
        const result = await services_api.contractApi.reject(item._id, { remark: item.remark });
        common_vendor.index.showToast({
          title: result.message || "已驳回",
          icon: "success"
        });
        this.getApprovalList();
      } catch (error) {
        common_vendor.index.__f__("error", "at pages/contract/approval.vue:125", "驳回失败:", error);
      } finally {
        this.loading = false;
      }
    },
    async cancel(item) {
      common_vendor.index.showModal({
        title: "确认撤销",
        content: "确定要撤销本次审批吗？",
        success: async (res) => {
          if (res.confirm) {
            try {
              this.loading = true;
              const result = await services_api.contractApi.cancel(item._id);
              common_vendor.index.showToast({
                title: result.message || "已撤销",
                icon: "success"
              });
              this.getApprovalList();
            } catch (error) {
              common_vendor.index.__f__("error", "at pages/contract/approval.vue:146", "撤销失败:", error);
            } finally {
              this.loading = false;
            }
          }
        }
      });
    }
  }
};
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return {
    a: common_vendor.f($data.approvalList, (item, index, i0) => {
      return common_vendor.e({
        a: common_vendor.t(item.contractName),
        b: common_vendor.t(item.status),
        c: common_vendor.n(`status-${this.getStatusClass(item.status)}`),
        d: common_vendor.t(item.contractNumber),
        e: common_vendor.t(item.signDate),
        f: common_vendor.t(item.deliveryDate),
        g: common_vendor.t(item.contractType),
        h: common_vendor.t(item.contractAmount),
        i: common_vendor.t(item.customerName),
        j: item.status === "待审批"
      }, item.status === "待审批" ? {
        k: item.remark,
        l: common_vendor.o(($event) => item.remark = $event.detail.value, index),
        m: common_vendor.o(($event) => $options.approve(item), index),
        n: common_vendor.o(($event) => $options.reject(item), index),
        o: common_vendor.o(($event) => $options.cancel(item), index)
      } : {}, {
        p: index
      });
    })
  };
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/contract/approval.js.map
