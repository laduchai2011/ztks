import express, { Router } from 'express';
import dotenv from 'dotenv';
import authentication_customer from '@src/auth/customer';
import Handle_Signin from './handle/Signin';
import Handle_Customer_Get_Me from './handle/Get_Me';
import Handle_Get_Customer_V1_By_Phone from './handle/Get_Customer_V1_By_Phone';

dotenv.config();

const router_query_customer: Router = express.Router();

const handle_signin = new Handle_Signin();
const handle_customer_get_me = new Handle_Customer_Get_Me();
const handle_get_customer_v1_by_phone = new Handle_Get_Customer_V1_By_Phone();

router_query_customer.post('/signin_customer', handle_signin.main);

router_query_customer.get(
    '/get_me',
    authentication_customer,
    handle_customer_get_me.setup,
    handle_customer_get_me.main
);

router_query_customer.post('/get_customer_v1_by_phone', handle_get_customer_v1_by_phone.main);

export default router_query_customer;
