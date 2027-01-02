import express, { Router } from 'express';
import dotenv from 'dotenv';
import Handle_Upsert_Customer_V1 from './handle/Upsert_Customer_V1';

dotenv.config();

const router_mutate_customer: Router = express.Router();

const handle_upsert_customer_v1 = new Handle_Upsert_Customer_V1();

router_mutate_customer.post('/upsert_customer_v1', handle_upsert_customer_v1.setup, handle_upsert_customer_v1.main);

export default router_mutate_customer;
