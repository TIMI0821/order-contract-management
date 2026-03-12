"use strict";
const common_vendor = require("../../common/vendor.js");
const services_api = require("../../services/api.js");
const _sfc_main = {
  data() {
    return {
      searchParams: {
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
      filteredCustomers: [],
      loading: false
    };
  },
  mounted() {
    this.searchCustomers();
  },
  methods: {
    async searchCustomers() {
      try {
        this.loading = true;
        const result = await services_api.customerApi.search(this.searchParams);
        this.filteredCustomers = result.data || [];
      } catch (error) {
        common_vendor.index.__f__("error", "at pages/customer/search.vue:117", "查询客户列表失败:", error);
      } finally {
        this.loading = false;
      }
    },
    resetSearch() {
      this.searchParams = {
        customerName: "",
        customerShortName: "",
        industry: "",
        customerType: "",
        contactPerson: "",
        contactPhone: "",
        customerAddress: ""
      };
      this.searchCustomers();
    },
    handleIndustryChange(e) {
      const index = e.detail.value;
      this.searchParams.industry = this.industries[index];
    },
    handleCustomerTypeChange(e) {
      const index = e.detail.value;
      this.searchParams.customerType = this.customerTypes[index];
    }
  }
};
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return common_vendor.e({
    a: $data.searchParams.customerName,
    b: common_vendor.o(($event) => $data.searchParams.customerName = $event.detail.value),
    c: $data.searchParams.customerShortName,
    d: common_vendor.o(($event) => $data.searchParams.customerShortName = $event.detail.value),
    e: common_vendor.t($data.searchParams.industry || "请选择行业"),
    f: $data.industries.indexOf($data.searchParams.industry),
    g: $data.industries,
    h: common_vendor.o((...args) => $options.handleIndustryChange && $options.handleIndustryChange(...args)),
    i: common_vendor.t($data.searchParams.customerType || "请选择客户类型"),
    j: $data.customerTypes.indexOf($data.searchParams.customerType),
    k: $data.customerTypes,
    l: common_vendor.o((...args) => $options.handleCustomerTypeChange && $options.handleCustomerTypeChange(...args)),
    m: $data.searchParams.contactPerson,
    n: common_vendor.o(($event) => $data.searchParams.contactPerson = $event.detail.value),
    o: $data.searchParams.contactPhone,
    p: common_vendor.o(($event) => $data.searchParams.contactPhone = $event.detail.value),
    q: $data.searchParams.customerAddress,
    r: common_vendor.o(($event) => $data.searchParams.customerAddress = $event.detail.value),
    s: common_vendor.o((...args) => $options.searchCustomers && $options.searchCustomers(...args)),
    t: common_vendor.o((...args) => $options.resetSearch && $options.resetSearch(...args)),
    v: $data.filteredCustomers.length === 0
  }, $data.filteredCustomers.length === 0 ? {} : {
    w: common_vendor.f($data.filteredCustomers, (customer, index, i0) => {
      return {
        a: common_vendor.t(customer.customerName),
        b: common_vendor.t(customer.customerShortName),
        c: common_vendor.t(customer.industry),
        d: common_vendor.t(customer.customerType),
        e: common_vendor.t(customer.contactPerson),
        f: common_vendor.t(customer.contactPhone),
        g: common_vendor.t(customer.customerAddress),
        h: index
      };
    })
  });
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/customer/search.js.map
