<template>
  <view class="container">
    <view class="search-box">
      <input type="text" v-model="searchKeyword" placeholder="请输入合同编号或合同名称" class="search-input" />
      <button type="default" @click="searchInvoices" class="search-btn">搜索</button>
    </view>
    
    <view class="result-list">
      <view v-if="filteredInvoices.length === 0" class="empty-result">
        <text>暂无匹配的合同信息</text>
      </view>
      <view v-else class="invoice-list">
        <view v-for="(invoice, index) in filteredInvoices" :key="index" class="invoice-item">
          <view class="item-header">
            <text class="contract-number">{{ invoice.contractNumber }}</text>
            <text class="contract-name">{{ invoice.contractName }}</text>
          </view>
          <view class="item-body">
            <view class="info-row">
              <text class="label">合同金额：</text>
              <text class="value">{{ invoice.contractAmount }} 元</text>
            </view>
            <view class="info-row">
              <text class="label">已开票金额：</text>
              <text class="value">{{ invoice.invoicedAmount }} 元</text>
            </view>
            <view class="info-row">
              <text class="label">未开票金额：</text>
              <text class="value">{{ invoice.uninvoicedAmount }} 元</text>
            </view>
            <view class="info-row">
              <text class="label">开票状态：</text>
              <text class="status" :class="invoice.statusClass">{{ invoice.status }}</text>
            </view>
          </view>
        </view>
      </view>
    </view>
  </view>
</template>

<script>
import { invoiceApi } from '../../services/api';

export default {
  data() {
    return {
      searchKeyword: '',
      filteredInvoices: [],
      loading: false
    }
  },
  mounted() {
    // 初始显示所有合同
    this.searchInvoices();
  },
  methods: {
    async searchInvoices() {
      try {
        this.loading = true;
        const result = await invoiceApi.search(this.searchKeyword);
        // 处理返回数据，添加 statusClass 字段
        this.filteredInvoices = (result.data || []).map(item => {
          let statusClass = 'invoiced';
          if (item.uninvoicedAmount > 0 && item.invoicedAmount > 0) {
            statusClass = 'partial';
          } else if (item.uninvoicedAmount > 0) {
            statusClass = 'uninvoiced';
          }
          return {
            ...item,
            statusClass
          };
        });
      } catch (error) {
        console.error('查询欠票数据失败:', error);
      } finally {
        this.loading = false;
      }
    }
  }
}
</script>

<style>
.container {
  padding: 20rpx;
  background-color: #f5f5f5;
  min-height: 100vh;
}

.search-box {
  display: flex;
  gap: 10rpx;
  margin-bottom: 20rpx;
}

.search-input {
  flex: 1;
  border: 1rpx solid #ddd;
  border-radius: 5rpx;
  padding: 20rpx;
  font-size: 28rpx;
  box-sizing: border-box;
  min-height: 80rpx;
  display: flex;
  align-items: center;
}

.search-btn {
  padding: 0 30rpx;
  background-color: #1E90FF;
  color: white;
  border: none;
  border-radius: 5rpx;
  font-size: 28rpx;
  min-height: 80rpx;
  display: flex;
  align-items: center;
  justify-content: center;
}

.result-list {
  background-color: white;
  border-radius: 10rpx;
  box-shadow: 0 2rpx 10rpx rgba(0, 0, 0, 0.1);
  min-height: 600rpx;
}

.empty-result {
  text-align: center;
  padding: 100rpx 0;
  color: #999;
  font-size: 28rpx;
}

.invoice-list {
  padding: 20rpx;
}

.invoice-item {
  border: 1rpx solid #eee;
  border-radius: 10rpx;
  padding: 20rpx;
  margin-bottom: 20rpx;
  background-color: #f9f9f9;
}

.invoice-item:last-child {
  margin-bottom: 0;
}

.item-header {
  margin-bottom: 15rpx;
  padding-bottom: 10rpx;
  border-bottom: 1rpx solid #eee;
}

.contract-number {
  font-size: 30rpx;
  font-weight: bold;
  color: #333;
  display: block;
  margin-bottom: 5rpx;
}

.contract-name {
  font-size: 26rpx;
  color: #666;
}

.item-body {
  font-size: 26rpx;
}

.info-row {
  margin-bottom: 10rpx;
  display: flex;
  align-items: center;
}

.label {
  width: 150rpx;
  color: #666;
}

.value {
  flex: 1;
  color: #333;
  font-weight: 500;
}

.status {
  padding: 5rpx 15rpx;
  border-radius: 15rpx;
  font-size: 24rpx;
}

.status.partial {
  background-color: #FFF3CD;
  color: #856404;
}

.status.uninvoiced {
  background-color: #F8D7DA;
  color: #721C24;
}

.status.invoiced {
  background-color: #D4EDDA;
  color: #155724;
}
</style>