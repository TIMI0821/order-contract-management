<template>
  <view class="container">
    <view class="approval-list">
      <view v-for="(item, index) in approvalList" :key="index" class="approval-item">
        <view class="item-header">
          <text class="contract-name">{{ item.contractName }}</text>
          <text :class="['status', `status-${this.getStatusClass(item.status)}`]">{{ item.status }}</text>
        </view>
        <view class="item-body">
          <view class="info-row">
            <text class="label">合同编号：</text>
            <text class="value">{{ item.contractNumber }}</text>
          </view>
          <view class="info-row">
            <text class="label">签订日期：</text>
            <text class="value">{{ item.signDate }}</text>
          </view>
          <view class="info-row">
            <text class="label">交货日期：</text>
            <text class="value">{{ item.deliveryDate }}</text>
          </view>
          <view class="info-row">
            <text class="label">合同类型：</text>
            <text class="value">{{ item.contractType }}</text>
          </view>
          <view class="info-row">
            <text class="label">合同金额：</text>
            <text class="value">{{ item.contractAmount }} 元</text>
          </view>
          <view class="info-row">
            <text class="label">客户名称：</text>
            <text class="value">{{ item.customerName }}</text>
          </view>
        </view>
        <view class="item-footer" v-if="item.status === '待审批'">
          <textarea v-model="item.remark" placeholder="请输入审批备注" class="remark-input"></textarea>
          <view class="button-group">
            <button type="primary" @click="approve(item)" class="btn approve">审核通过</button>
            <button type="default" @click="reject(item)" class="btn reject">驳回</button>
            <button type="default" @click="cancel(item)" class="btn cancel">撤销</button>
          </view>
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
        '已驳回': 'rejected',
        '已撤销': 'cancelled'
      };
      return statusMap[status] || 'unknown';
    },
    async getApprovalList() {
      try {
        this.loading = true;
        const result = await contractApi.getApprovalList();
        this.approvalList = result.data || [];
      } catch (error) {
        console.error('获取待审批合同列表失败:', error);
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
        const result = await contractApi.approve(item._id, { remark: item.remark });
        uni.showToast({
          title: result.message || '审核通过',
          icon: 'success'
        });
        // 重新获取列表
        this.getApprovalList();
      } catch (error) {
        console.error('审核通过失败:', error);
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
        const result = await contractApi.reject(item._id, { remark: item.remark });
        uni.showToast({
          title: result.message || '已驳回',
          icon: 'success'
        });
        // 重新获取列表
        this.getApprovalList();
      } catch (error) {
        console.error('驳回失败:', error);
      } finally {
        this.loading = false;
      }
    },
    async cancel(item) {
      uni.showModal({
        title: '确认撤销',
        content: '确定要撤销本次审批吗？',
        success: async (res) => {
          if (res.confirm) {
            try {
              this.loading = true;
              const result = await contractApi.cancel(item._id);
              uni.showToast({
                title: result.message || '已撤销',
                icon: 'success'
              });
              // 重新获取列表
              this.getApprovalList();
            } catch (error) {
              console.error('撤销失败:', error);
            } finally {
              this.loading = false;
            }
          }
        }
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

.contract-name {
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

.status-cancelled {
  background-color: #E2E3E5;
  color: #383D41;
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
  gap: 15rpx;
}

.btn {
  flex: 1;
  padding: 20rpx;
  border-radius: 5rpx;
  font-size: 26rpx;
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

.btn.cancel {
  background-color: #6C757D;
  color: white;
  border: none;
}
</style>