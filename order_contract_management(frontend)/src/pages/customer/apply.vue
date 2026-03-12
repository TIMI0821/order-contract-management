<template>
  <view class="container">
    <view class="form-container">
      <form @submit.prevent="submitForm">
        <view class="form-item">
          <text class="label">客户名称 *</text>
          <input type="text" v-model="form.customerName" placeholder="请输入客户名称" class="input" />
        </view>
        <view class="form-item">
          <text class="label">客户简称 *</text>
          <input type="text" v-model="form.customerShortName" placeholder="请输入客户简称" class="input" />
        </view>
        <view class="form-item">
          <text class="label">行业 *</text>
          <picker :value="industryIndex" @change="handleIndustryChange" :range="industries" class="picker">
            <view class="picker-view">
              {{ form.industry || '请选择行业' }}
            </view>
          </picker>
        </view>
        <view class="form-item">
          <text class="label">客户类型 *</text>
          <picker :value="customerTypeIndex" @change="handleCustomerTypeChange" :range="customerTypes" class="picker">
            <view class="picker-view">
              {{ form.customerType || '请选择客户类型' }}
            </view>
          </picker>
        </view>
        <view class="form-item">
          <text class="label">联系人 *</text>
          <input type="text" v-model="form.contactPerson" placeholder="请输入联系人" class="input" />
        </view>
        <view class="form-item">
          <text class="label">联系电话 *</text>
          <input type="number" v-model="form.contactPhone" placeholder="请输入联系电话" class="input" />
        </view>
        <view class="form-item">
          <text class="label">客户地址 *</text>
          <textarea v-model="form.customerAddress" placeholder="请输入客户地址" class="textarea"></textarea>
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
import { customerApi } from '../../services/api';

export default {
  data() {
    return {
      form: {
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
      loading: false
    }
  },
  computed: {
    industryIndex() {
      return this.industries.indexOf(this.form.industry);
    },
    customerTypeIndex() {
      return this.customerTypes.indexOf(this.form.customerType);
    }
  },
  methods: {
    handleIndustryChange(e) {
      const index = e.detail.value;
      this.form.industry = this.industries[index];
    },
    handleCustomerTypeChange(e) {
      const index = e.detail.value;
      this.form.customerType = this.customerTypes[index];
    },
    async submitForm() {
      // 表单验证
      if (!this.form.customerName || !this.form.customerShortName || !this.form.industry || 
          !this.form.customerType || !this.form.contactPerson || !this.form.contactPhone || 
          !this.form.customerAddress) {
        uni.showToast({
          title: '请填写所有必填项',
          icon: 'none'
        });
        return;
      }
      
      try {
        this.loading = true;
        const result = await customerApi.apply(this.form);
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
        customerName: '',
        customerShortName: '',
        industry: '',
        customerType: '',
        contactPerson: '',
        contactPhone: '',
        customerAddress: ''
      };
    },
    cancelApply() {
      uni.showModal({
        title: '确认撤销',
        content: '确定要撤销本次申请吗？',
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

.textarea {
  border: 1rpx solid #ddd;
  border-radius: 5rpx;
  padding: 15rpx;
  font-size: 28rpx;
  width: 100%;
  box-sizing: border-box;
  height: 150rpx;
  resize: none;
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