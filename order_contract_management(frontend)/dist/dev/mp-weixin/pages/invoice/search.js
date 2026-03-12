"use strict";
const common_vendor = require("../../common/vendor.js");
const services_api = require("../../services/api.js");
const _sfc_main = {
  data() {
    return {
      searchKeyword: "",
      filteredInvoices: [],
      loading: false
    };
  },
  mounted() {
    this.searchInvoices();
  },
  methods: {
    async searchInvoices() {
      try {
        this.loading = true;
        const result = await services_api.invoiceApi.search(this.searchKeyword);
        this.filteredInvoices = (result.data || []).map((item) => {
          let statusClass = "invoiced";
          if (item.uninvoicedAmount > 0 && item.invoicedAmount > 0) {
            statusClass = "partial";
          } else if (item.uninvoicedAmount > 0) {
            statusClass = "uninvoiced";
          }
          return {
            ...item,
            statusClass
          };
        });
      } catch (error) {
        common_vendor.index.__f__("error", "at pages/invoice/search.vue:76", "查询欠票数据失败:", error);
      } finally {
        this.loading = false;
      }
    }
  }
};
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return common_vendor.e({
    a: $data.searchKeyword,
    b: common_vendor.o(($event) => $data.searchKeyword = $event.detail.value),
    c: common_vendor.o((...args) => $options.searchInvoices && $options.searchInvoices(...args)),
    d: $data.filteredInvoices.length === 0
  }, $data.filteredInvoices.length === 0 ? {} : {
    e: common_vendor.f($data.filteredInvoices, (invoice, index, i0) => {
      return {
        a: common_vendor.t(invoice.contractNumber),
        b: common_vendor.t(invoice.contractName),
        c: common_vendor.t(invoice.contractAmount),
        d: common_vendor.t(invoice.invoicedAmount),
        e: common_vendor.t(invoice.uninvoicedAmount),
        f: common_vendor.t(invoice.status),
        g: common_vendor.n(invoice.statusClass),
        h: index
      };
    })
  });
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/invoice/search.js.map
