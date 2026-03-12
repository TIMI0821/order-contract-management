<template>
  <view class="container">
    <view class="approval-list">
      <view v-for="(item, index) in approvalList" :key="index" class="approval-item">
        <view class="item-header">
          <text class="customer-name">{{ item.customerName }}</text>
          <text :class="['status', `status-${this.getStatusClass(item.status)}`]">{{ item.status }}</text>
        </view>
        <view class="item-body">
          <view class="info-row">
            <text class="label">客户简称：</text>
            <text class="value">{{ item.customerShortName }}</text>
          </view>
          <view class="info-row">
            <text class="label">行业：</text>
            <text class="value">{{ item.industry }}</text>
          </view>
          <view class="info-row">
            <text class="label">客户类型：</text>
            <text class="value">{{ item.customerType }}</text>
          </view>
          <view class="info-row">
            <text class="label">联系人：</text>
            <text class="value">{{ item.contactPerson }}</text>
          </view>
          <view class="info-row">
            <text class="label">联系电话：</text>
            <text class="value">{{ item.contactPhone }}</text>
          </view>
          <view class="info-row">
            <text class="label">客户地址：</text>
            <text class="value">{{ item.customerAddress }}</text>
          </view>
        </view>
        <view class="item-footer" v-if="item.status === '待审批'">
          <textarea v-model="item.remark" placeholder="请输入审批备注" class="remark-input"></textarea>
          <view class="button-group">
            <button type="primary" @click="approve(item)" class="btn approve">通过</button>
            <button type="default" @click="reject(item)" class="btn reject">驳回</button>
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
      approvalList: [],
      loading: false
    }
  },
  mounted() {
    this.getApprovalList();
  },
  methods: {
    getStatusClass(status) {
      const statusMap = {
        '待审批': 'pending',
        '已通过': 'approved',
        '已驳回': 'rejected'
      };
      return statusMap[status] || 'unknown';
    },
    async getApprovalList() {
      try {
        this.loading = true;
        const result = await customerApi.getApprovalList();
        this.approvalList = result.data || [];
      } catch (error) {
        console.error('获取待审批客户列表失败:', error);
      } finally {
        this.loading = false;
      }
    },
    async approve(item) {
      if (!item.remark) {
        uni.showToast({
          title: '请填写审批备注',
          icon: 'none'
        });
        return;
      }
      
      try {
        this.loading = true;
        const result = await customerApi.approve(item._id, { remark: item.remark });
        uni.showToast({
          title: result.message || '审批通过',
          icon: 'success'
        });
        // 重新获取列表
        this.getApprovalList();
      } catch (error) {
        console.error('审批通过失败:', error);
      } finally {
        this.loading = false;
      }
    },
    async reject(item) {
      if (!item.remark) {
        uni.showToast({
          title: '请填写审批备注',
          icon: 'none'
        });
        return;
      }
      
      try {
        this.loading = true;
        const result = await customerApi.reject(item._id, { remark: item.remark });
        uni.showToast({
          title: result.message || '审批驳回',
          icon: 'success'
        });
        // 重新获取列表
        this.getApprovalList();
      } catch (error) {
        console.error('审批驳回失败:', error);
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

.approval-list {
  display: flex;
  flex-direction: column;
  gap: 20rpx;
}

.approval-item {
  background-color: white;
  border-radius: 10rpx;
  padding: 20rpx;
  box-shadow: 0 2rpx 10rpx rgba(0, 0, 0, 0.1);
}

.item-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20rpx;
  padding-bottom: 15rpx;
  border-bottom: 1rpx solid #eee;
}

.customer-name {
  font-size: 32rpx;
  font-weight: bold;
  color: #333;
}

.status {
  padding: 5rpx 15rpx;
  border-radius: 15rpx;
  font-size: 24rpx;
}

.status-pending {
  background-color: #FFF3CD;
  color: #856404;
}

.status-approved {
  background-color: #D4EDDA;
  color: #155724;
}

.status-rejected {
  background-color: #F8D7DA;
  color: #721C24;
}

.item-body {
  margin-bottom: 20rpx;
}

.info-row {
  display: flex;
  margin-bottom: 10rpx;
  font-size: 26rpx;
}

.label {
  width: 150rpx;
  color: #666;
}

.value {
  flex: 1;
  color: #333;
}

.item-footer {
  margin-top: 20rpx;
  padding-top: 20rpx;
  border-top: 1rpx solid #eee;
}

.remark-input {
  border: 1rpx solid #ddd;
  border-radius: 5rpx;
  padding: 20rpx;
  font-size: 28rpx;
  width: 100%;
  box-sizing: border-box;
  height: 120rpx;
  resize: none;
  margin-bottom: 20rpx;
}

.button-group {
  display: flex;
  gap: 20rpx;
}

.btn {
  flex: 1;
  padding: 20rpx;
  border-radius: 5rpx;
  font-size: 28rpx;
  font-weight: 500;
}

.btn.approve {
  background-color: #28A745;
  color: white;
  border: none;
}

.btn.reject {
  background-color: #DC3545;
  color: white;
  border: none;
}
</style>