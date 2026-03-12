const { Customer } = require('../models');

// 客户入网申请
exports.createCustomer = async (req, res) => {
  try {
    const { customerName, customerShortName, industry, customerType, contactPerson, contactPhone, customerAddress } = req.body;
    
    const customer = new Customer({
      customerName,
      customerShortName,
      industry,
      customerType,
      contactPerson,
      contactPhone,
      customerAddress,
      status: '待审批'
    });
    
    await customer.save();
    
    res.status(200).json({
      code: 200,
      message: '申请成功',
      data: customer
    });
  } catch (error) {
    res.status(500).json({
      code: 500,
      message: '服务器错误',
      data: null
    });
  }
};

// 获取待审批客户列表
exports.getApprovalCustomers = async (req, res) => {
  try {
    const customers = await Customer.find({ status: '待审批' });
    
    res.status(200).json({
      code: 200,
      message: '获取成功',
      data: customers
    });
  } catch (error) {
    res.status(500).json({
      code: 500,
      message: '服务器错误',
      data: null
    });
  }
};

// 审批客户（通过）
exports.approveCustomer = async (req, res) => {
  try {
    const { id } = req.params;
    const { remark } = req.body;
    
    const customer = await Customer.findByIdAndUpdate(
      id,
      { status: '已通过', remark, updatedAt: Date.now() },
      { new: true }
    );
    
    if (!customer) {
      return res.status(404).json({
        code: 404,
        message: '客户不存在',
        data: null
      });
    }
    
    res.status(200).json({
      code: 200,
      message: '审批通过',
      data: {
        id: customer._id,
        status: customer.status
      }
    });
  } catch (error) {
    res.status(500).json({
      code: 500,
      message: '服务器错误',
      data: null
    });
  }
};

// 驳回客户
exports.rejectCustomer = async (req, res) => {
  try {
    const { id } = req.params;
    const { remark } = req.body;
    
    const customer = await Customer.findByIdAndUpdate(
      id,
      { status: '已驳回', remark, updatedAt: Date.now() },
      { new: true }
    );
    
    if (!customer) {
      return res.status(404).json({
        code: 404,
        message: '客户不存在',
        data: null
      });
    }
    
    res.status(200).json({
      code: 200,
      message: '已驳回',
      data: {
        id: customer._id,
        status: customer.status
      }
    });
  } catch (error) {
    res.status(500).json({
      code: 500,
      message: '服务器错误',
      data: null
    });
  }
};

// 查询客户列表
exports.getCustomers = async (req, res) => {
  try {
    const { customerName, customerShortName, industry, customerType, contactPerson, contactPhone, customerAddress } = req.query;
    
    const query = {};
    if (customerName) query.customerName = { $regex: customerName, $options: 'i' };
    if (customerShortName) query.customerShortName = { $regex: customerShortName, $options: 'i' };
    if (industry) query.industry = { $regex: industry, $options: 'i' };
    if (customerType) query.customerType = { $regex: customerType, $options: 'i' };
    if (contactPerson) query.contactPerson = { $regex: contactPerson, $options: 'i' };
    if (contactPhone) query.contactPhone = { $regex: contactPhone, $options: 'i' };
    if (customerAddress) query.customerAddress = { $regex: customerAddress, $options: 'i' };
    
    const customers = await Customer.find(query);
    
    res.status(200).json({
      code: 200,
      message: '查询成功',
      data: customers
    });
  } catch (error) {
    res.status(500).json({
      code: 500,
      message: '服务器错误',
      data: null
    });
  }
};