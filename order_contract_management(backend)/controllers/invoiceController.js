const { Invoice, Contract } = require('../models');

// 开票管理
exports.createInvoice = async (req, res) => {
  try {
    const { contractNumber, invoiceAmount, invoiceDate } = req.body;
    
    // 检查合同是否存在
    const contract = await Contract.findOne({ contractNumber });
    if (!contract) {
      return res.status(404).json({
        code: 404,
        message: '合同不存在',
        data: null
      });
    }
    
    const invoice = new Invoice({
      contractNumber,
      invoiceAmount: parseFloat(invoiceAmount),
      invoiceDate: new Date(invoiceDate)
    });
    
    await invoice.save();
    
    res.status(200).json({
      code: 200,
      message: '提交成功',
      data: invoice
    });
  } catch (error) {
    res.status(500).json({
      code: 500,
      message: '服务器错误',
      data: null
    });
  }
};

// 获取合同列表（用于开票）
exports.getContractsForInvoicing = async (req, res) => {
  try {
    // 获取所有已通过的合同
    const contracts = await Contract.find({ status: '已通过' });
    
    // 计算每个合同的已开票金额
    const contractsWithInvoicedAmount = await Promise.all(
      contracts.map(async (contract) => {
        const invoices = await Invoice.find({ contractNumber: contract.contractNumber });
        const invoicedAmount = invoices.reduce((sum, invoice) => sum + invoice.invoiceAmount, 0);
        
        return {
          contractNumber: contract.contractNumber,
          contractName: contract.contractName,
          contractAmount: contract.contractAmount,
          invoicedAmount
        };
      })
    );
    
    res.status(200).json({
      code: 200,
      message: '获取成功',
      data: contractsWithInvoicedAmount
    });
  } catch (error) {
    res.status(500).json({
      code: 500,
      message: '服务器错误',
      data: null
    });
  }
};

// 欠票查询
exports.searchUninvoiced = async (req, res) => {
  try {
    const { keyword } = req.query;
    
    // 构建查询条件
    const query = { status: '已通过' };
    if (keyword) {
      query.$or = [
        { contractNumber: { $regex: keyword, $options: 'i' } },
        { contractName: { $regex: keyword, $options: 'i' } }
      ];
    }
    
    // 获取符合条件的合同
    const contracts = await Contract.find(query);
    
    // 计算每个合同的欠票情况
    const uninvoicedContracts = await Promise.all(
      contracts.map(async (contract) => {
        const invoices = await Invoice.find({ contractNumber: contract.contractNumber });
        const invoicedAmount = invoices.reduce((sum, invoice) => sum + invoice.invoiceAmount, 0);
        const uninvoicedAmount = contract.contractAmount - invoicedAmount;
        
        let status = '未开票';
        if (invoicedAmount > 0 && uninvoicedAmount > 0) {
          status = '部分开票';
        } else if (uninvoicedAmount === 0) {
          status = '已全开';
        }
        
        return {
          contractNumber: contract.contractNumber,
          contractName: contract.contractName,
          contractAmount: contract.contractAmount,
          invoicedAmount,
          uninvoicedAmount,
          status
        };
      })
    );
    
    res.status(200).json({
      code: 200,
      message: '查询成功',
      data: uninvoicedContracts
    });
  } catch (error) {
    res.status(500).json({
      code: 500,
      message: '服务器错误',
      data: null
    });
  }
};