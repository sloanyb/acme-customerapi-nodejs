import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';
import { Address } from './Address';

@Entity('customers')
export class Customer {
    @PrimaryGeneratedColumn()
    id!: number;

    @Column() firstName!: string;
    @Column() surname!: string;
    @Column() email!: string;
    @Column() phoneNumber!: string;
    @Column() nationalInsuranceNumber!: string;
    @Column() passwordHash!: string;
    @Column({ nullable: true }) createdAt!: Date;

    @OneToMany(() => Address, address => address.customer, { eager: true })
    addresses!: Address[];
}
