<template>
  <view class="container">
    <view class="form-container">
      <form @submit.prevent="submitForm">
        <view class="form-item">
          <text class="label">合同号 *</text>
          <picker :value="contractIndex" :range="contractNumbers" class="picker" @change="handleContractChange">
            <view class="picker-view">
              {{ form.contractNumber || '请选择合同号' }}
            </view>
          </picker>
        </view>
        <view class="form-item" v-if="selectedContract">
          <text class="label">合同名称</text>
          <input type="text" v-model="selectedContract.contractName" placeholder="合同名称" class="input" disabled />
        </view>
        <view class="form-item" v-if="selectedContract">
          <text class="label">合同金额</text>
          <input type="number" v-model="selectedContract.contractAmount" placeholder="合同金额" class="input" disabled />
        </view>
        <view class="form-item" v-if="selectedContract">
          <text class="label">已开票金额</text>
          <input type="number" v-model="selectedContract.invoicedAmount" placeholder="已开票金额" class="input" disabled />
        </view>
        <view class="form-item" v-if="selectedContract">
          <text class="label">剩余可开票金额</text>
          <input type="number" v-model="remainingAmount" placeholder="剩余可开票金额" class="input" disabled />
        </view>
        <view class="form-item">
          <text class="label">本次开票金额 *</text>
          <input type="number" v-model="form.invoiceAmount" placeholder="请输入本次开票金额" class="input" />
        </view>
        <view class="form-item">
          <text class="label">开票日期 *</text>
          <picker mode="date" :value="form.invoiceDate" start="2020-01-01" end="2030-12-31" @change="bindDateChange">
            <view class="picker">
              {{ form.invoiceDate || '请选择开票日期' }}
            </view>
          </picker>
        </view>
        <view class="button-group">
          <button type="primary" @click="submitForm" class="btn primary">提交</button>
          <button type="default" @click="resetForm" class="btn default">重置</button>
        </view>
      </form>
    </view>
  </view>
</template>

<script>
import { invoiceApi } from '../../services/api';

export default {
  data() {
    return {
      form: {
        contractNumber: '',
        invoiceAmount: '',
        invoiceDate: ''
      },
      contracts: [],
      contractNumbers: [],
      selectedContract: null,
      remainingAmount: 0,
      loading: false
    }
  },
  computed: {
    contractIndex() {
      return this.contractNumbers.indexOf(this.form.contractNumber);
    }
  },
  mounted() {
    // 初始化合同号列表
    this.getContracts();
  },
  methods: {
    async getContracts() {
      try {
        this.loading = true;
        const result = await invoiceApi.getContracts();
        this.contracts = result.data || [];
        this.contractNumbers = this.contracts.map(contract => contract.contractNumber);
      } catch (error) {
        console.error('获取合同列表失败:', error);
      } finally {
        this.loading = false;
      }
    },
    bindDateChange(e) {
      this.form.invoiceDate = e.detail.value;
    },
    handleContractChange(e) {
      const index = e.detail.value;
      this.form.contractNumber = this.contractNumbers[index];
      // 查找选中的合同
      this.selectedContract = this.contracts.find(contract => contract.contractNumber === this.form.contractNumber);
      // 计算剩余可开票金额
      this.calculateRemainingAmount();
    },
    calculateRemainingAmount() {
      if (this.selectedContract) {
        this.remainingAmount = parseFloat(this.selectedContract.contractAmount) - parseFloat(this.selectedContract.invoicedAmount);
      } else {
        this.remainingAmount = 0;
      }
    },
    async submitForm() {
      // 表单验证
      if (!this.form.contractNumber || !this.form.invoiceAmount || !this.form.invoiceDate) {
        uni.showToast({
          title: '请填写所有必填项',
          icon: 'none'
        });
        return;
      }
      
      // 验证开票金额
      const invoiceAmount = parseFloat(this.form.invoiceAmount);
      if (invoiceAmount <= 0) {
        uni.showToast({
          title: '开票金额必须大于0',
          icon: 'none'
        });
        return;
      }
      
      if (invoiceAmount > this.remainingAmount) {
        uni.showToast({
          title: '开票金额不能超过剩余可开票金额',
          icon: 'none'
        });
        return;
      }
      
      try {
        this.loading = true;
        const result = await invoiceApi.input(this.form);
        uni.showToast({
          title: result.message || '提交成功',
          icon: 'success'
        });
        
        // 重新获取合同列表
        this.getContracts();
        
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
        invoiceAmount: '',
        invoiceDate: ''
      };
      this.selectedContract = null;
      this.remainingAmount = 0;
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