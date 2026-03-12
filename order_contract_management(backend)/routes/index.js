const express = require('express');
const router = express.Router();

const customerController = require('../controllers/customerController');
const contractController = require('../controllers/contractController');
const invoiceController = require('../controllers/invoiceController');

// 客户管理接口
router.post('/api/customers', customerController.createCustomer);
router.get('/api/customers/approval', customerController.getApprovalCustomers);
router.put('/api/customers/:id/approve', customerController.approveCustomer);
router.put('/api/customers/:id/reject', customerController.rejectCustomer);
router.get('/api/customers', customerController.getCustomers);

// 合同管理接口
router.post('/api/contracts', contractController.createContract);
router.get('/api/contracts/approval', contractController.getApprovalContracts);
router.put('/api/contracts/:id/approve', contractController.approveContract);
router.put('/api/contracts/:id/reject', contractController.rejectContract);
router.put('/api/contracts/:id/cancel', contractController.cancelContract);
router.get('/api/contracts/select-customers', contractController.getSelectCustomers);

// 发票管理接口
router.post('/api/invoices', invoiceController.createInvoice);
router.get('/api/invoices/contracts', invoiceController.getContractsForInvoicing);
router.get('/api/invoices/search', invoiceController.searchUninvoiced);

module.exports = router;