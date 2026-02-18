import { Router } from 'express';
import { CustomerService } from '../service/CustomerService';

const router = Router();

const customerService = new CustomerService();

router.post('/:id', async (req, res) => {
    const id = parseInt(req.params.id);
    const customer = await customerService.getCustomerById(id);
    res.json(customer);
});

router.get('/', async (req, res) => {
    const customers = await customerService.getAllCustomers();
    res.json(customers);
});

router.get('/search', async (req, res) => {
    const surname = req.query.surname as string;
    const customers = await customerService.searchBySurname(surname);
    res.json(customers);
});

router.get('/delete/:id', async (req, res) => {
    const id = parseInt(req.params.id);
    await customerService.deleteCustomer(id);
    res.sendStatus(200);
});

export default router;
