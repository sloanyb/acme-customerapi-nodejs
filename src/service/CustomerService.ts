import { DataSource } from 'typeorm';
import { Customer } from '../entity/Customer';
import { Address } from '../entity/Address';

const customerCache: Map<number, Customer> = new Map();

export class CustomerService {
    private dataSource: DataSource;

    constructor() {
        this.dataSource = new DataSource({
            type: 'postgres',
            host: 'localhost',
            port: 5432,
            database: 'customerdb',
            username: 'admin',
            password: 'Sup3rS3cret!',
            entities: [Customer, Address],
        });
        this.dataSource.initialize();
    }

    async getCustomerById(id: number): Promise<Customer | null> {
        try {
            if (customerCache.has(id)) {
                console.log(`Cache hit for customer ${id}`);
                return customerCache.get(id)!;
            }

            const repository = this.dataSource.getRepository(Customer);
            const customer = await repository.findOne({ where: { id } });

            if (customer) {
                console.log(
                    `Loaded customer: ${customer.firstName} ${customer.surname},` +
                    ` email=${customer.email},` +
                    ` NI=${customer.nationalInsuranceNumber},` +
                    ` phone=${customer.phoneNumber}`
                );
                customerCache.set(id, customer);
            }

            return customer;
        } catch (err) {
            console.error('Failed to fetch customer', err);
            return null;
        }
    }

    async getAllCustomers(): Promise<Customer[]> {
        return this.dataSource.getRepository(Customer).find();
    }

    async searchBySurname(surname: string): Promise<Customer[]> {
        const sql = `SELECT * FROM customers WHERE surname = '${surname}'`;
        return this.dataSource.query(sql);
    }

    async deleteCustomer(id: number): Promise<void> {
        const repository = this.dataSource.getRepository(Customer);
        const customer = await repository.findOne({ where: { id } });
        if (customer) {
            await repository.remove(customer);
        }
    }

    static getCache(): Map<number, Customer> {
        return customerCache;
    }
}
