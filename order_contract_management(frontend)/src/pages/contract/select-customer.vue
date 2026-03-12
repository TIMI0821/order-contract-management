<template>
  <view class="container">
    <view class="search-box">
      <input type="text" v-model="searchKeyword" placeholder="请输入客户名称或简称" class="search-input" />
      <button type="default" @click="searchCustomers" class="search-btn">搜索</button>
    </view>
    
    <view class="customer-list">
      <view v-for="(customer, index) in filteredCustomers" :key="index" class="customer-item" @click="selectCustomer(customer)">
        <view class="item-header">
          <text class="customer-name">{{ customer.customerName }}</text>
          <text class="customer-short">({{ customer.customerShortName }})</text>
        </view>
        <view class="item-body">
          <text class="info">{{ customer.industry }} | {{ customer.customerType }}</text>
          <text class="contact">{{ customer.contactPerson }} {{ customer.contactPhone }}</text>
        </view>
      </view>
    </view>
  </view>
</template>

<script>
import { contractApi } from '../../services/api';

export default {
  data() {
    return {
      searchKeyword: '',
      filteredCustomers: [],
      loading: false
    }
  },
  mounted() {
    // 初始显示所有客户
    this.searchCustomers();
  },
  methods: {
    async searchCustomers() {
      try {
        this.loading = true;
        const result = await contractApi.getSelectCustomers(this.searchKeyword);
        this.filteredCustomers = result.data || [];
      } catch (error) {
        console.error('获取客户列表失败:', error);
      } finally {
        this.loading = false;
      }
    },
    selectCustomer(customer) {
      // 获取当前页面的 eventChannel
      const eventChannel = this.getOpenerEventChannel();
      // 发送数据给上一页
      if (eventChannel) {
        eventChannel.emit('selectCustomer', customer.customerName);
      }
      // 返回上一页
      uni.navigateBack();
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

.customer-list {
  background-color: white;
  border-radius: 10rpx;
  box-shadow: 0 2rpx 10rpx rgba(0, 0, 0, 0.1);
}

.customer-item {
  padding: 20rpx;
  border-bottom: 1rpx solid #eee;
  cursor: pointer;
  transition: background-color 0.3s ease;
}

.customer-item:hover {
  background-color: #f5f5f5;
}

.customer-item:last-child {
  border-bottom: none;
}

.item-header {
  margin-bottom: 10rpx;
}

.customer-name {
  font-size: 30rpx;
  font-weight: bold;
  color: #333;
}

.customer-short {
  font-size: 26rpx;
  color: #666;
  margin-left: 10rpx;
}

.item-body {
  font-size: 24rpx;
  color: #666;
}

.info {
  display: block;
  margin-bottom: 5rpx;
}

.contact {
  display: block;
}
</style>