"use strict";
const common_vendor = require("../../common/vendor.js");
const _sfc_main = {
  methods: {
    navigateTo(url) {
      common_vendor.index.navigateTo({
        url
      });
    }
  }
};
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return {
    a: common_vendor.o(($event) => $options.navigateTo("/pages/customer/apply")),
    b: common_vendor.o(($event) => $options.navigateTo("/pages/customer/approval")),
    c: common_vendor.o(($event) => $options.navigateTo("/pages/customer/search")),
    d: common_vendor.o(($event) => $options.navigateTo("/pages/contract/input")),
    e: common_vendor.o(($event) => $options.navigateTo("/pages/contract/approval")),
    f: common_vendor.o(($event) => $options.navigateTo("/pages/invoice/input")),
    g: common_vendor.o(($event) => $options.navigateTo("/pages/invoice/search"))
  };
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/index/index.js.map
