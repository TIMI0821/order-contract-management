const { Contract, Customer } = require('../models');

// 生成合同编号
const generateContractNumber = () => {
  const date = new Date();
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const random = String(Math.floor(Math.random() * 1000)).padStart(3, '0');
  return `C${year}${month}${random}`;
};

// 合同录入
exports.createContract = async (req, res) => {
  try {
    const { contractName, signDate, deliveryDate, contractType, contractAmount, customerName } = req.body;
    
    const contract = new Contract({
      contractNumber: generateContractNumber(),
      contractName,
      signDate: new Date(signDate),
      deliveryDate: new Date(deliveryDate),
      contractType,
      contractAmount: parseFloat(contractAmount),
      customerName,
      status: '待审批'
    });
    
    await contract.save();
    
    res.status(200).json({
      code: 200,
      message: '提交成功',
      data: contract
    });
  } catch (error) {
    res.status(500).json({
      code: 500,
      message: '服务器错误',
      data: null
    });
  }
};

// 获取待审批合同列表
exports.getApprovalContracts = async (req, res) => {
  try {
    const contracts = await Contract.find({ status: '待审批' });
    
    res.status(200).json({
      code: 200,
      message: '获取成功',
      data: contracts
    });
  } catch (error) {
    res.status(500).json({
      code: 500,
      message: '服务器错误',
      data: null
    });
  }
};

// 审批合同（通过）
exports.approveContract = async (req, res) => {
  try {
    const { id } = req.params;
    const { remark } = req.body;
    
    const contract = await Contract.findByIdAndUpdate(
      id,
      { status: '已通过', remark, updatedAt: Date.now() },
      { new: true }
    );
    
    if (!contract) {
      return res.status(404).json({
        code: 404,
        message: '合同不存在',
        data: null
      });
    }
    
    res.status(200).json({
      code: 200,
      message: '审核通过',
      data: {
        id: contract._id,
        status: contract.status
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

// 驳回合同
exports.rejectContract = async (req, res) => {
  try {
    const { id } = req.params;
    const { remark } = req.body;
    
    const contract = await Contract.findByIdAndUpdate(
      id,
      { status: '已驳回', remark, updatedAt: Date.now() },
      { new: true }
    );
    
    if (!contract) {
      return res.status(404).json({
        code: 404,
        message: '合同不存在',
        data: null
      });
    }
    
    res.status(200).json({
      code: 200,
      message: '已驳回',
      data: {
        id: contract._id,
        status: contract.status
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

// 撤销合同
exports.cancelContract = async (req, res) => {
  try {
    const { id } = req.params;
    
    const contract = await Contract.findByIdAndUpdate(
      id,
      { status: '已撤销', updatedAt: Date.now() },
      { new: true }
    );
    
    if (!contract) {
      return res.status(404).json({
        code: 404,
        message: '合同不存在',
        data: null
      });
    }
    
    res.status(200).json({
      code: 200,
      message: '已撤销',
      data: {
        id: contract._id,
        status: contract.status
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

// 获取用于选择的客户列表
exports.getSelectCustomers = async (req, res) => {
  try {
    const { keyword } = req.query;
    
    const query = { status: '已通过' };
    if (keyword) {
      query.$or = [
        { customerName: { $regex: keyword, $options: 'i' } },
        { customerShortName: { $regex: keyword, $options: 'i' } }
      ];
    }
    
    const customers = await Customer.find(query);
    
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