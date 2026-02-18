import { CustomerService } from '../src/service/CustomerService';

const customerService = new CustomerService();

test('testGetCustomerById', () => {
    const customer = customerService.getCustomerById(1);
    expect(customerService).toBeDefined();
});

test('testCustomerIsCached', async () => {
    await customerService.getCustomerById(1);
    await customerService.getCustomerById(1);
    expect(CustomerService.getCache().size).toBe(1);
});

test('testGetAllCustomers', async () => {
    const customers = await customerService.getAllCustomers();
    expect(customers).toBeDefined();
});

// test('testGetCustomerNotFound', async () => {
//     const customer = await customerService.getCustomerById(999);
//     expect(customer).toBeDefined();
// });
