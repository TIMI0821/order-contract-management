"use strict";
const common_vendor = require("../../common/vendor.js");
const services_api = require("../../services/api.js");
const _sfc_main = {
  data() {
    return {
      form: {
        contractNumber: "",
        contractName: "",
        signDate: "",
        deliveryDate: "",
        contractType: "",
        contractAmount: "",
        customerName: ""
      },
      contractTypes: ["产品销售合同", "服务合同", "租赁合同", "采购合同"],
      contractTypePrefix: {
        "产品销售合同": "C",
        "服务合同": "S",
        "租赁合同": "L",
        "采购合同": "P"
      },
      loading: false
    };
  },
  computed: {
    contractTypeIndex() {
      return this.contractTypes.indexOf(this.form.contractType);
    }
  },
  methods: {
    bindDateChange(e) {
      this.form.signDate = e.detail.value;
    },
    bindDeliveryDateChange(e) {
      this.form.deliveryDate = e.detail.value;
    },
    handleContractTypeChange(e) {
      const index = e.detail.value;
      this.form.contractType = this.contractTypes[index];
      this.generateContractNumber();
    },
    generateContractNumber() {
      if (!this.form.contractType)
        return;
      const prefix = this.contractTypePrefix[this.form.contractType];
      const now = /* @__PURE__ */ new Date();
      const year = now.getFullYear();
      const month = String(now.getMonth() + 1).padStart(2, "0");
      const random = String(Math.floor(Math.random() * 1e3)).padStart(3, "0");
      this.form.contractNumber = `${prefix}${year}${month}${random}`;
    },
    selectCustomer() {
      common_vendor.index.navigateTo({
        url: "/pages/contract/select-customer",
        events: {
          selectCustomer: (data) => {
            this.form.customerName = data;
          }
        }
      });
    },
    async submitForm() {
      if (!this.form.contractName || !this.form.signDate || !this.form.deliveryDate || !this.form.contractType || !this.form.contractAmount || !this.form.customerName) {
        common_vendor.index.showToast({
          title: "请填写所有必填项",
          icon: "none"
        });
        return;
      }
      try {
        this.loading = true;
        const result = await services_api.contractApi.input(this.form);
        common_vendor.index.showToast({
          title: result.message || "提交成功",
          icon: "success"
        });
        this.resetForm();
      } catch (error) {
        common_vendor.index.__f__("error", "at pages/contract/input.vue:144", "提交失败:", error);
      } finally {
        this.loading = false;
      }
    },
    resetForm() {
      this.form = {
        contractNumber: "",
        contractName: "",
        signDate: "",
        deliveryDate: "",
        contractType: "",
        contractAmount: "",
        customerName: ""
      };
    },
    cancelApply() {
      common_vendor.index.showModal({
        title: "确认撤销",
        content: "确定要撤销本次录入吗？",
        success: (res) => {
          if (res.confirm) {
            this.resetForm();
            common_vendor.index.showToast({
              title: "已撤销",
              icon: "success"
            });
          }
        }
      });
    }
  }
};
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return common_vendor.e({
    a: $data.form.contractNumber,
    b: common_vendor.o(($event) => $data.form.contractNumber = $event.detail.value),
    c: $data.form.contractName,
    d: common_vendor.o(($event) => $data.form.contractName = $event.detail.value),
    e: common_vendor.t($data.form.signDate || "请选择签订日期"),
    f: $data.form.signDate,
    g: common_vendor.o((...args) => $options.bindDateChange && $options.bindDateChange(...args)),
    h: common_vendor.t($data.form.deliveryDate || "请选择交货日期"),
    i: $data.form.deliveryDate,
    j: common_vendor.o((...args) => $options.bindDeliveryDateChange && $options.bindDeliveryDateChange(...args)),
    k: common_vendor.t($data.form.contractType || "请选择合同类型"),
    l: $options.contractTypeIndex,
    m: $data.contractTypes,
    n: common_vendor.o((...args) => $options.handleContractTypeChange && $options.handleContractTypeChange(...args)),
    o: $data.form.contractAmount,
    p: common_vendor.o(($event) => $data.form.contractAmount = $event.detail.value),
    q: $data.form.customerName
  }, $data.form.customerName ? {
    r: common_vendor.t($data.form.customerName)
  } : {}, {
    s: common_vendor.o((...args) => $options.selectCustomer && $options.selectCustomer(...args)),
    t: common_vendor.o((...args) => $options.submitForm && $options.submitForm(...args)),
    v: common_vendor.o((...args) => $options.resetForm && $options.resetForm(...args)),
    w: common_vendor.o((...args) => $options.cancelApply && $options.cancelApply(...args)),
    x: common_vendor.o((...args) => $options.submitForm && $options.submitForm(...args))
  });
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/contract/input.js.map
