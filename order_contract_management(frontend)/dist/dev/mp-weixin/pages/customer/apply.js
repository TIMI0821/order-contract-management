"use strict";
const common_vendor = require("../../common/vendor.js");
const services_api = require("../../services/api.js");
const _sfc_main = {
  data() {
    return {
      form: {
        customerName: "",
        customerShortName: "",
        industry: "",
        customerType: "",
        contactPerson: "",
        contactPhone: "",
        customerAddress: ""
      },
      industries: ["信息技术", "制造业", "金融业", "教育", "医疗", "零售", "其他"],
      customerTypes: ["国有企业", "民营企业", "外资企业", "合资企业", "个体工商户", "其他"],
      loading: false
    };
  },
  computed: {
    industryIndex() {
      return this.industries.indexOf(this.form.industry);
    },
    customerTypeIndex() {
      return this.customerTypes.indexOf(this.form.customerType);
    }
  },
  methods: {
    handleIndustryChange(e) {
      const index = e.detail.value;
      this.form.industry = this.industries[index];
    },
    handleCustomerTypeChange(e) {
      const index = e.detail.value;
      this.form.customerType = this.customerTypes[index];
    },
    async submitForm() {
      if (!this.form.customerName || !this.form.customerShortName || !this.form.industry || !this.form.customerType || !this.form.contactPerson || !this.form.contactPhone || !this.form.customerAddress) {
        common_vendor.index.showToast({
          title: "请填写所有必填项",
          icon: "none"
        });
        return;
      }
      try {
        this.loading = true;
        const result = await services_api.customerApi.apply(this.form);
        common_vendor.index.showToast({
          title: result.message || "提交成功",
          icon: "success"
        });
        this.resetForm();
      } catch (error) {
        common_vendor.index.__f__("error", "at pages/customer/apply.vue:111", "提交失败:", error);
      } finally {
        this.loading = false;
      }
    },
    resetForm() {
      this.form = {
        customerName: "",
        customerShortName: "",
        industry: "",
        customerType: "",
        contactPerson: "",
        contactPhone: "",
        customerAddress: ""
      };
    },
    cancelApply() {
      common_vendor.index.showModal({
        title: "确认撤销",
        content: "确定要撤销本次申请吗？",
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
  return {
    a: $data.form.customerName,
    b: common_vendor.o(($event) => $data.form.customerName = $event.detail.value),
    c: $data.form.customerShortName,
    d: common_vendor.o(($event) => $data.form.customerShortName = $event.detail.value),
    e: common_vendor.t($data.form.industry || "请选择行业"),
    f: $options.industryIndex,
    g: common_vendor.o((...args) => $options.handleIndustryChange && $options.handleIndustryChange(...args)),
    h: $data.industries,
    i: common_vendor.t($data.form.customerType || "请选择客户类型"),
    j: $options.customerTypeIndex,
    k: common_vendor.o((...args) => $options.handleCustomerTypeChange && $options.handleCustomerTypeChange(...args)),
    l: $data.customerTypes,
    m: $data.form.contactPerson,
    n: common_vendor.o(($event) => $data.form.contactPerson = $event.detail.value),
    o: $data.form.contactPhone,
    p: common_vendor.o(($event) => $data.form.contactPhone = $event.detail.value),
    q: $data.form.customerAddress,
    r: common_vendor.o(($event) => $data.form.customerAddress = $event.detail.value),
    s: common_vendor.o((...args) => $options.submitForm && $options.submitForm(...args)),
    t: common_vendor.o((...args) => $options.resetForm && $options.resetForm(...args)),
    v: common_vendor.o((...args) => $options.cancelApply && $options.cancelApply(...args)),
    w: common_vendor.o((...args) => $options.submitForm && $options.submitForm(...args))
  };
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/customer/apply.js.map
