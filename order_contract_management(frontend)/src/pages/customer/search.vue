<template>
  <view class="container">
    <view class="search-form">
      <view class="form-item">
        <text class="label">客户名称</text>
        <input type="text" v-model="searchParams.customerName" placeholder="请输入客户名称" class="input" />
      </view>
      <view class="form-item">
        <text class="label">客户简称</text>
        <input type="text" v-model="searchParams.customerShortName" placeholder="请输入客户简称" class="input" />
      </view>
      <view class="form-item">
        <text class="label">行业</text>
        <picker :value="industries.indexOf(searchParams.industry)" :range="industries" class="picker" @change="handleIndustryChange">
          <view class="picker-view">
            {{ searchParams.industry || '请选择行业' }}
          </view>
        </picker>
      </view>
      <view class="form-item">
        <text class="label">客户类型</text>
        <picker :value="customerTypes.indexOf(searchParams.customerType)" :range="customerTypes" class="picker" @change="handleCustomerTypeChange">
          <view class="picker-view">
            {{ searchParams.customerType || '请选择客户类型' }}
          </view>
        </picker>
      </view>
      <view class="form-item">
        <text class="label">联系人</text>
        <input type="text" v-model="searchParams.contactPerson" placeholder="请输入联系人" class="input" />
      </view>
      <view class="form-item">
        <text class="label">联系电话</text>
        <input type="number" v-model="searchParams.contactPhone" placeholder="请输入联系电话" class="input" />
      </view>
      <view class="form-item">
        <text class="label">客户地址</text>
        <input type="text" v-model="searchParams.customerAddress" placeholder="请输入客户地址" class="input" />
      </view>
      <view class="button-group">
        <button type="primary" @click="searchCustomers" class="btn primary">查询</button>
        <button type="default" @click="resetSearch" class="btn default">重置</button>
      </view>
    </view>
    
    <view class="search-result">
      <text class="result-title">查询结果</text>
      <view v-if="filteredCustomers.length === 0" class="empty-result">
        <text>暂无匹配的客户信息</text>
      </view>
      <view v-else class="customer-list">
        <view v-for="(customer, index) in filteredCustomers" :key="index" class="customer-item">
          <view class="item-header">
            <text class="customer-name">{{ customer.customerName }}</text>
            <text class="customer-short">({{ customer.customerShortName }})</text>
          </view>
          <view class="item-body">
            <view class="info-row">
              <text class="label">行业：</text>
              <text class="value">{{ customer.industry }}</text>
            </view>
            <view class="info-row">
              <text class="label">客户类型：</text>
              <text class="value">{{ customer.customerType }}</text>
            </view>
            <view class="info-row">
              <text class="label">联系人：</text>
              <text class="value">{{ customer.contactPerson }}</text>
            </view>
            <view class="info-row">
              <text class="label">联系电话：</text>
              <text class="value">{{ customer.contactPhone }}</text>
            </view>
            <view class="info-row">
              <text class="label">客户地址：</text>
              <text class="value">{{ customer.customerAddress }}</text>
            </view>
          </view>
        </view>
      </view>
    </view>
  </view>
</template>

<script>
import { customerApi } from '../../services/api';

export default {
  data() {
    return {
      searchParams: {
        customerName: '',
        customerShortName: '',
        industry: '',
        customerType: '',
        contactPerson: '',
        contactPhone: '',
        customerAddress: ''
      },
      industries: ['信息技术', '制造业', '金融业', '教育', '医疗', '零售', '其他'],
      customerTypes: ['国有企业', '民营企业', '外资企业', '合资企业', '个体工商户', '其他'],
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
        const result = await customerApi.search(this.searchParams);
        this.filteredCustomers = result.data || [];
      } catch (error) {
        console.error('查询客户列表失败:', error);
      } finally {
        this.loading = false;
      }
    },
    resetSearch() {
      this.searchParams = {
        customerName: '',
        customerShortName: '',
        industry: '',
        customerType: '',
        contactPerson: '',
        contactPhone: '',
        customerAddress: ''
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
}
</script>

<style>
.container {
  padding: 20rpx;
  background-color: #f5f5f5;
  min-height: 100vh;
}

.search-form {
  background-color: white;
  border-radius: 10rpx;
  padding: 30rpx;
  box-shadow: 0 2rpx 10rpx rgba(0, 0, 0, 0.1);
  margin-bottom: 30rpx;
}

.form-item {
  margin-bottom: 20rpx;
}

.label {
  display: block;
  font-size: 28rpx;
  color: #333;
  margin-bottom: 10rpx;
  font-weight: 500;
}

.input {
  border: 1rpx solid #ddd;
  border-radius: 5rpx;
  padding: 20rpx;
  font-size: 28rpx;
  width: 100%;
  box-sizing: border-box;
  min-height: 80rpx;
  display: flex;
  align-items: center;
}

.picker {
  border: 1rpx solid #ddd;
  border-radius: 5rpx;
  padding: 20rpx;
  font-size: 28rpx;
  width: 100%;
  box-sizing: border-box;
  min-height: 80rpx;
  display: flex;
  align-items: center;
}

.picker-view {
  color: #666;
}

.button-group {
  display: flex;
  gap: 20rpx;
  margin-top: 30rpx;
}

.btn {
  flex: 1;
  padding: 20rpx;
  border-radius: 5rpx;
  font-size: 28rpx;
  font-weight: 500;
}

.btn.primary {
  background-color: #1E90FF;
  color: white;
  border: none;
}

.btn.default {
  background-color: #f5f5f5;
  color: #333;
  border: 1rpx solid #ddd;
}

.search-result {
  background-color: white;
  border-radius: 10rpx;
  padding: 30rpx;
  box-shadow: 0 2rpx 10rpx rgba(0, 0, 0, 0.1);
}

.result-title {
  font-size: 32rpx;
  font-weight: bold;
  color: #333;
  margin-bottom: 20rpx;
  border-left: 6rpx solid #1E90FF;
  padding-left: 15rpx;
}

.empty-result {
  text-align: center;
  padding: 50rpx 0;
  color: #999;
  font-size: 28rpx;
}

.customer-list {
  display: flex;
  flex-direction: column;
  gap: 20rpx;
}

.customer-item {
  border: 1rpx solid #eee;
  border-radius: 5rpx;
  padding: 20rpx;
  background-color: #f9f9f9;
}

.item-header {
  margin-bottom: 15rpx;
  padding-bottom: 10rpx;
  border-bottom: 1rpx solid #eee;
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
  font-size: 26rpx;
}

.info-row {
  margin-bottom: 10rpx;
  display: flex;
}

.label {
  width: 150rpx;
  color: #666;
  font-size: 26rpx;
  font-weight: normal;
  margin-bottom: 0;
}

.value {
  flex: 1;
  color: #333;
}
</style>