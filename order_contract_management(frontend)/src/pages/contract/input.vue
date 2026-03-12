<template>
  <view class="container">
    <view class="form-container">
      <form @submit.prevent="submitForm">
        <view class="form-item">
          <text class="label">合同编号</text>
          <input type="text" v-model="form.contractNumber" placeholder="系统自动生成" class="input" disabled />
        </view>
        <view class="form-item">
          <text class="label">合同名称 *</text>
          <input type="text" v-model="form.contractName" placeholder="请输入合同名称" class="input" />
        </view>
        <view class="form-item">
          <text class="label">签订日期 *</text>
          <picker mode="date" :value="form.signDate" start="2020-01-01" end="2030-12-31" @change="bindDateChange">
            <view class="picker">
              {{ form.signDate || '请选择签订日期' }}
            </view>
          </picker>
        </view>
        <view class="form-item">
          <text class="label">交货日期 *</text>
          <picker mode="date" :value="form.deliveryDate" start="2020-01-01" end="2030-12-31" @change="bindDeliveryDateChange">
            <view class="picker">
              {{ form.deliveryDate || '请选择交货日期' }}
            </view>
          </picker>
        </view>
        <view class="form-item">
          <text class="label">合同类型 *</text>
          <picker :value="contractTypeIndex" :range="contractTypes" class="picker" @change="handleContractTypeChange">
            <view class="picker-view">
              {{ form.contractType || '请选择合同类型' }}
            </view>
          </picker>
        </view>
        <view class="form-item">
          <text class="label">合同金额 *</text>
          <input type="number" v-model="form.contractAmount" placeholder="请输入合同金额" class="input" />
        </view>
        <view class="form-item">
          <text class="label">客户名称 *</text>
          <view class="customer-select" @click="selectCustomer">
            <text v-if="form.customerName">{{ form.customerName }}</text>
            <text v-else class="placeholder">请选择客户</text>
          </view>
        </view>
        <view class="button-group">
          <button type="primary" @click="submitForm" class="btn primary">提交</button>
          <button type="default" @click="resetForm" class="btn default">重置</button>
          <button type="default" @click="cancelApply" class="btn default">撤销</button>
        </view>
      </form>
    </view>
  </view>
</template>

<script>
import { contractApi } from '../../services/api';

export default {
  data() {
    return {
      form: {
        contractNumber: '',
        contractName: '',
        signDate: '',
        deliveryDate: '',
        contractType: '',
        contractAmount: '',
        customerName: ''
      },
      contractTypes: ['产品销售合同', '服务合同', '租赁合同', '采购合同'],
      contractTypePrefix: {
        '产品销售合同': 'C',
        '服务合同': 'S',
        '租赁合同': 'L',
        '采购合同': 'P'
      },
      loading: false
    }
  },
  computed: {
    contractTypeIndex() {
      return this.contractTypes.indexOf(this.form.contractType);
    }
  },
  methods: {
    bindDateChange(e) {
      this.form.signDate = e.detail.value;
    },
    bindDeliveryDateChange(e) {
      this.form.deliveryDate = e.detail.value;
    },
    handleContractTypeChange(e) {
      const index = e.detail.value;
      this.form.contractType = this.contractTypes[index];
      // 生成合同编号
      this.generateContractNumber();
    },
    generateContractNumber() {
      if (!this.form.contractType) return;
      
      const prefix = this.contractTypePrefix[this.form.contractType];
      const now = new Date();
      const year = now.getFullYear();
      const month = String(now.getMonth() + 1).padStart(2, '0');
      const random = String(Math.floor(Math.random() * 1000)).padStart(3, '0');
      
      this.form.contractNumber = `${prefix}${year}${month}${random}`;
    },
    selectCustomer() {
      uni.navigateTo({
        url: '/pages/contract/select-customer',
        events: {
          selectCustomer: (data) => {
            this.form.customerName = data;
          }
        }
      });
    },
    async submitForm() {
      // 表单验证
      if (!this.form.contractName || !this.form.signDate || !this.form.deliveryDate || 
          !this.form.contractType || !this.form.contractAmount || !this.form.customerName) {
        uni.showToast({
          title: '请填写所有必填项',
          icon: 'none'
        });
        return;
      }
      
      try {
        this.loading = true;
        const result = await contractApi.input(this.form);
        uni.showToast({
          title: result.message || '提交成功',
          icon: 'success'
        });
        
        // 重置表单
        this.resetForm();
      } catch (error) {
        console.error('提交失败:', error);
      } finally {
        this.loading = false;
      }
    },
    resetForm() {
      this.form = {
        contractNumber: '',
        contractName: '',
        signDate: '',
        deliveryDate: '',
        contractType: '',
        contractAmount: '',
        customerName: ''
      };
    },
    cancelApply() {
      uni.showModal({
        title: '确认撤销',
        content: '确定要撤销本次录入吗？',
        success: (res) => {
          if (res.confirm) {
            this.resetForm();
            uni.showToast({
              title: '已撤销',
              icon: 'success'
            });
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

.form-container {
  background-color: white;
  border-radius: 10rpx;
  padding: 30rpx;
  box-shadow: 0 2rpx 10rpx rgba(0, 0, 0, 0.1);
}

.form-item {
  margin-bottom: 30rpx;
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
  color: #666;
}

.customer-select {
  border: 1rpx solid #ddd;
  border-radius: 5rpx;
  padding: 20rpx;
  font-size: 28rpx;
  width: 100%;
  box-sizing: border-box;
  min-height: 80rpx;
  display: flex;
  justify-content: space-between;
  align-items: center;
  cursor: pointer;
}

.placeholder {
  color: #999;
}

.arrow {
  color: #999;
  font-size: 24rpx;
}

.button-group {
  display: flex;
  gap: 20rpx;
  margin-top: 40rpx;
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
</style>