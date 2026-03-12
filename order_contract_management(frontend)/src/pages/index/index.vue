<template>
  <view class="container">
    <view class="header">
      <text class="header-title">订单管理系统</text>
    </view>
    <view class="nav-container">
      <!-- 客户管理 -->
      <view class="nav-section">
        <text class="section-title">客户管理</text>
        <view class="nav-grid">
          <view class="nav-item" @click="navigateTo('/pages/customer/apply')">
            <view class="nav-icon customer-icon">客</view>
            <text class="nav-text">客户入网申请</text>
          </view>
          <view class="nav-item" @click="navigateTo('/pages/customer/approval')">
            <view class="nav-icon approval-icon">审</view>
            <text class="nav-text">客户入网审批</text>
          </view>
          <view class="nav-item" @click="navigateTo('/pages/customer/search')">
            <view class="nav-icon search-icon">查</view>
            <text class="nav-text">客户查询</text>
          </view>
        </view>
      </view>
      
      <!-- 合同管理 -->
      <view class="nav-section">
        <text class="section-title">合同管理</text>
        <view class="nav-grid">
          <view class="nav-item" @click="navigateTo('/pages/contract/input')">
            <view class="nav-icon contract-icon">合</view>
            <text class="nav-text">合同录入</text>
          </view>
          <view class="nav-item" @click="navigateTo('/pages/contract/approval')">
            <view class="nav-icon approval-icon">审</view>
            <text class="nav-text">合同审批</text>
          </view>
        </view>
      </view>
      
      <!-- 开票管理 -->
      <view class="nav-section">
        <text class="section-title">开票管理</text>
        <view class="nav-grid">
          <view class="nav-item" @click="navigateTo('/pages/invoice/input')">
            <view class="nav-icon invoice-icon">票</view>
            <text class="nav-text">开票管理</text>
          </view>
          <view class="nav-item" @click="navigateTo('/pages/invoice/search')">
            <view class="nav-icon search-icon">查</view>
            <text class="nav-text">欠票查询</text>
          </view>
        </view>
      </view>
    </view>
  </view>
</template>

<script>
export default {
  methods: {
    navigateTo(url) {
      uni.navigateTo({
        url: url
      });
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

.header {
  background-color: #1E90FF;
  color: white;
  padding: 30rpx;
  border-radius: 10rpx;
  margin-bottom: 30rpx;
  text-align: center;
}

.header-title {
  font-size: 40rpx;
  font-weight: bold;
}

.nav-section {
  background-color: white;
  border-radius: 10rpx;
  padding: 20rpx;
  margin-bottom: 30rpx;
  box-shadow: 0 2rpx 10rpx rgba(0, 0, 0, 0.1);
}

.section-title {
  font-size: 32rpx;
  font-weight: bold;
  color: #333;
  margin-bottom: 20rpx;
  border-left: 6rpx solid #1E90FF;
  padding-left: 15rpx;
}

.nav-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20rpx;
}

.nav-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 30rpx 0;
  background-color: #f9f9f9;
  border-radius: 10rpx;
  cursor: pointer;
  transition: all 0.3s ease;
}

.nav-item:hover {
  background-color: #e6f7ff;
  transform: translateY(-5rpx);
}

.nav-icon {
  width: 80rpx;
  height: 80rpx;
  border-radius: 50%;
  margin-bottom: 15rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 40rpx;
  color: white;
}

.customer-icon {
  background-color: #4CAF50;
}

.approval-icon {
  background-color: #FF9800;
}

.search-icon {
  background-color: #9C27B0;
}

.contract-icon {
  background-color: #2196F3;
}

.invoice-icon {
  background-color: #F44336;
}

.nav-text {
  font-size: 24rpx;
  color: #333;
  text-align: center;
}
</style>
