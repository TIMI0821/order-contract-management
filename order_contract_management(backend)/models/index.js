const mongoose = require('mongoose');

// 客户模型
const customerSchema = new mongoose.Schema({
  customerName: {
    type: String,
    required: true,
    maxlength: 255
  },
  customerShortName: {
    type: String,
    required: true,
    maxlength: 100
  },
  industry: {
    type: String,
    required: true,
    maxlength: 100
  },
  customerType: {
    type: String,
    required: true,
    maxlength: 100
  },
  contactPerson: {
    type: String,
    required: true,
    maxlength: 100
  },
  contactPhone: {
    type: String,
    required: true,
    maxlength: 20
  },
  customerAddress: {
    type: String,
    required: true,
    maxlength: 500
  },
  status: {
    type: String,
    default: '待审批',
    enum: ['待审批', '已通过', '已驳回']
  },
  remark: {
    type: String
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
});

// 合同模型
const contractSchema = new mongoose.Schema({
  contractNumber: {
    type: String,
    required: true,
    unique: true,
    maxlength: 50
  },
  contractName: {
    type: String,
    required: true,
    maxlength: 255
  },
  signDate: {
    type: Date,
    required: true
  },
  deliveryDate: {
    type: Date,
    required: true
  },
  contractType: {
    type: String,
    required: true,
    maxlength: 100
  },
  contractAmount: {
    type: Number,
    required: true
  },
  customerName: {
    type: String,
    required: true,
    maxlength: 255
  },
  status: {
    type: String,
    default: '待审批',
    enum: ['待审批', '已通过', '已驳回', '已撤销']
  },
  remark: {
    type: String
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
});

// 发票模型
const invoiceSchema = new mongoose.Schema({
  contractNumber: {
    type: String,
    required: true,
    maxlength: 50
  },
  invoiceAmount: {
    type: Number,
    required: true
  },
  invoiceDate: {
    type: Date,
    required: true
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
});

// 生成模型
const Customer = mongoose.model('Customer', customerSchema);
const Contract = mongoose.model('Contract', contractSchema);
const Invoice = mongoose.model('Invoice', invoiceSchema);

module.exports = {
  Customer,
  Contract,
  Invoice
};