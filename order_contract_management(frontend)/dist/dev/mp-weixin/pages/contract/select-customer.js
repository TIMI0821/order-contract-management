"use strict";
const common_vendor = require("../../common/vendor.js");
const services_api = require("../../services/api.js");
const _sfc_main = {
  data() {
    return {
      searchKeyword: "",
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
        const result = await services_api.contractApi.getSelectCustomers(this.searchKeyword);
        this.filteredCustomers = result.data || [];
      } catch (error) {
        common_vendor.index.__f__("error", "at pages/contract/select-customer.vue:45", "获取客户列表失败:", error);
      } finally {
        this.loading = false;
      }
    },
    selectCustomer(customer) {
      const eventChannel = this.getOpenerEventChannel();
      if (eventChannel) {
        eventChannel.emit("selectCustomer", customer.customerName);
      }
      common_vendor.index.navigateBack();
    }
  }
};
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return {
    a: $data.searchKeyword,
    b: common_vendor.o(($event) => $data.searchKeyword = $event.detail.value),
    c: common_vendor.o((...args) => $options.searchCustomers && $options.searchCustomers(...args)),
    d: common_vendor.f($data.filteredCustomers, (customer, index, i0) => {
      return {
        a: common_vendor.t(customer.customerName),
        b: common_vendor.t(customer.customerShortName),
        c: common_vendor.t(customer.industry),
        d: common_vendor.t(customer.customerType),
        e: common_vendor.t(customer.contactPerson),
        f: common_vendor.t(customer.contactPhone),
        g: index,
        h: common_vendor.o(($event) => $options.selectCustomer(customer), index)
      };
    })
  };
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/contract/select-customer.js.map
