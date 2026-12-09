import express, { Express } from 'express';

import router_query_customer_v1 from './router/query';
import router_mutate_customer_v1 from './router/mutate';

const service_customer_v1: Express = express();

service_customer_v1.use(`/query`, router_query_customer_v1);
service_customer_v1.use(`/mutate`, router_mutate_customer_v1);

export default service_customer_v1;
