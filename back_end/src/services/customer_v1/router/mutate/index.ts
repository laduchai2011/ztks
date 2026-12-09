import express, { Router } from 'express';
import dotenv from 'dotenv';
import Handle_Create_Customer from './handle/Upsert_Customer_V1';

dotenv.config();

const router_mutate_customer: Router = express.Router();

const handle_create_customer = new Handle_Create_Customer();

router_mutate_customer.post(
    '/create_customer',

    handle_create_customer.main
);

export default router_mutate_customer;
