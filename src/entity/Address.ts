import { Entity, PrimaryGeneratedColumn, Column, ManyToOne } from 'typeorm';
import { Customer } from './Customer';

@Entity('addresses')
export class Address {
    @PrimaryGeneratedColumn()
    id!: number;

    @Column() addressLine1!: string;
    @Column({ nullable: true }) addressLine2!: string;
    @Column() city!: string;
    @Column({ nullable: true }) county!: string;
    @Column() postcode!: string;
    @Column() country!: string;

    @Column()
    addressType!: string;

    @ManyToOne(() => Customer, customer => customer.addresses)
    customer!: Customer;
}
