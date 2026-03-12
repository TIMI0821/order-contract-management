"use strict";
const common_vendor = require("../../common/vendor.js");
const services_api = require("../../services/api.js");
const _sfc_main = {
  data() {
    return {
      form: {
        contractNumber: "",
        invoiceAmount: "",
        invoiceDate: ""
      },
      contracts: [],
      contractNumbers: [],
      selectedContract: null,
      remainingAmount: 0,
      loading: false
    };
  },
  computed: {
    contractIndex() {
      return this.contractNumbers.indexOf(this.form.contractNumber);
    }
  },
  mounted() {
    this.getContracts();
  },
  methods: {
    async getContracts() {
      try {
        this.loading = true;
        const result = await services_api.invoiceApi.getContracts();
        this.contracts = result.data || [];
        this.contractNumbers = this.contracts.map((contract) => contract.contractNumber);
      } catch (error) {
        common_vendor.index.__f__("error", "at pages/invoice/input.vue:85", "获取合同列表失败:", error);
      } finally {
        this.loading = false;
      }
    },
    bindDateChange(e) {
      this.form.invoiceDate = e.detail.value;
    },
    handleContractChange(e) {
      const index = e.detail.value;
      this.form.contractNumber = this.contractNumbers[index];
      this.selectedContract = this.contracts.find((contract) => contract.contractNumber === this.form.contractNumber);
      this.calculateRemainingAmount();
    },
    calculateRemainingAmount() {
      if (this.selectedContract) {
        this.remainingAmount = parseFloat(this.selectedContract.contractAmount) - parseFloat(this.selectedContract.invoicedAmount);
      } else {
        this.remainingAmount = 0;
      }
    },
    async submitForm() {
      if (!this.form.contractNumber || !this.form.invoiceAmount || !this.form.invoiceDate) {
        common_vendor.index.showToast({
          title: "请填写所有必填项",
          icon: "none"
        });
        return;
      }
      const invoiceAmount = parseFloat(this.form.invoiceAmount);
      if (invoiceAmount <= 0) {
        common_vendor.index.showToast({
          title: "开票金额必须大于0",
          icon: "none"
        });
        return;
      }
      if (invoiceAmount > this.remainingAmount) {
        common_vendor.index.showToast({
          title: "开票金额不能超过剩余可开票金额",
          icon: "none"
        });
        return;
      }
      try {
        this.loading = true;
        const result = await services_api.invoiceApi.input(this.form);
        common_vendor.index.showToast({
          title: result.message || "提交成功",
          icon: "success"
        });
        this.getContracts();
        this.resetForm();
      } catch (error) {
        common_vendor.index.__f__("error", "at pages/invoice/input.vue:150", "提交失败:", error);
      } finally {
        this.loading = false;
      }
    },
    resetForm() {
      this.form = {
        contractNumber: "",
        invoiceAmount: "",
        invoiceDate: ""
      };
      this.selectedContract = null;
      this.remainingAmount = 0;
    }
  }
};
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return common_vendor.e({
    a: common_vendor.t($data.form.contractNumber || "请选择合同号"),
    b: $options.contractIndex,
    c: $data.contractNumbers,
    d: common_vendor.o((...args) => $options.handleContractChange && $options.handleContractChange(...args)),
    e: $data.selectedContract
  }, $data.selectedContract ? {
    f: $data.selectedContract.contractName,
    g: common_vendor.o(($event) => $data.selectedContract.contractName = $event.detail.value)
  } : {}, {
    h: $data.selectedContract
  }, $data.selectedContract ? {
    i: $data.selectedContract.contractAmount,
    j: common_vendor.o(($event) => $data.selectedContract.contractAmount = $event.detail.value)
  } : {}, {
    k: $data.selectedContract
  }, $data.selectedContract ? {
    l: $data.selectedContract.invoicedAmount,
    m: common_vendor.o(($event) => $data.selectedContract.invoicedAmount = $event.detail.value)
  } : {}, {
    n: $data.selectedContract
  }, $data.selectedContract ? {
    o: $data.remainingAmount,
    p: common_vendor.o(($event) => $data.remainingAmount = $event.detail.value)
  } : {}, {
    q: $data.form.invoiceAmount,
    r: common_vendor.o(($event) => $data.form.invoiceAmount = $event.detail.value),
    s: common_vendor.t($data.form.invoiceDate || "请选择开票日期"),
    t: $data.form.invoiceDate,
    v: common_vendor.o((...args) => $options.bindDateChange && $options.bindDateChange(...args)),
    w: common_vendor.o((...args) => $options.submitForm && $options.submitForm(...args)),
    x: common_vendor.o((...args) => $options.resetForm && $options.resetForm(...args)),
    y: common_vendor.o((...args) => $options.submitForm && $options.submitForm(...args))
  });
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/invoice/input.js.map
