import express, { Express } from 'express';
import dotenv from 'dotenv';
import cookieParser from 'cookie-parser';
import process from 'process';
import cors from 'cors';
import { redis_server } from '@src/connect';
import { rabbit_server } from '@src/connect';
import ServiceRedis from '@src/cache/cacheRedis';
import { connectMongo } from './connect/mongo';
import { getEnv } from './mode';
import { myEnv } from './mode/type';

dotenv.config();

const services = (process.env.SERVICES ?? '').split(',').map((s) => s.trim());

const app: Express = express();

const isProduct = process.env.NODE_ENV === 'production';
const port = isProduct ? process.env.PORT : 4000;

const apiString = isProduct ? '' : '/api';
const prefix = getEnv() === myEnv.Dev ? '/api' : '';

app.use(cookieParser());
app.use(apiString, express.json());
app.use(apiString, express.urlencoded({ extended: true }));

const originArray: string[] = isProduct
    ? ['https://wztks.taokosao.com', 'https://ztks.taokosao.com', 'https://mtks.taokosao.com']
    : ['http://localhost:3000', 'http://localhost:3001', 'http://localhost:3002'];
app.use(
    cors({
        origin: originArray,
        methods: ['GET', 'POST', 'PATCH', 'PUT', 'DELETE', 'OPTIONS'],
        credentials: true,
        exposedHeaders: ['x-account-id', 'x-access-token', 'x-refresh-token', 'x-socket-token'],
    })
);

app.use(`${apiString}/hello`, (req, res) => {
    res.send('hello');
});

(async () => {
    await redis_server.init();
    await rabbit_server.init();

    const serviceRedis = ServiceRedis.getInstance();
    await serviceRedis.init();

    await connectMongo();

    if (services.includes('image')) {
        // const service_image = (await import('./services/image')).default;
        // app.use(`${prefix}/service_image`, service_image);
        const service_image_v1 = (await import('./services/image_v1')).default;
        app.use(`${prefix}/service__image_v1`, service_image_v1);
    }

    if (services.includes('video')) {
        // const service_video = (await import('./services/video')).default;
        // app.use(`${prefix}/service_video`, service_video);
        const service_video_v1 = (await import('./services/video_v1')).default;
        app.use(`${prefix}/service__video_v1`, service_video_v1);
    }

    if (services.includes('account')) {
        const service_account = (await import('@src/services/account')).default;
        app.use(`${prefix}/service__account`, service_account);
    }

    if (services.includes('message')) {
        const service_message_v1 = (await import('./services/message_v1')).default;
        app.use(`${prefix}/service__message_v1`, service_message_v1);
        const hook_Data = (await import('./services/message_v1/hook_data')).hook_Data;
        hook_Data();
    }

    if (services.includes('call')) {
        const service_call = (await import('./services/call')).default;
        app.use(`${prefix}/service__call`, service_call);
    }

    if (services.includes('call_agent')) {
        const service__call_agent = (await import('./services/call_agent')).default;
        app.use(`${prefix}/service__call_agent`, service__call_agent);
    }

    if (services.includes('note')) {
        const service_note = (await import('@src/services/note')).default;
        app.use(`${prefix}/service__note`, service_note);
    }

    if (services.includes('zalo')) {
        const service_zalo = (await import('@src/services/zalo')).default;
        app.use(`${prefix}/service__zalo`, service_zalo);
    }

    if (services.includes('chat_session')) {
        const service__chat_session = (await import('@src/services/chat_session')).default;
        app.use(`${prefix}/service__chat_session`, service__chat_session);
    }

    if (services.includes('chat_room')) {
        const service__chat_room = (await import('@src/services/chat_room')).default;
        app.use(`${prefix}/service__chat_room`, service__chat_room);
    }

    if (services.includes('order')) {
        const service_order = (await import('@src/services/order')).default;
        app.use(`${prefix}/service__order`, service_order);
    }

    if (services.includes('order_v1')) {
        const service_order_v1 = (await import('@src/services/order_v1')).default;
        app.use(`${prefix}/service__order_v1`, service_order_v1);
    }

    if (services.includes('agent')) {
        const service_agent = (await import('@src/services/agent')).default;
        app.use(`${prefix}/service__agent`, service_agent);
    }

    if (services.includes('wallet')) {
        const service_wallet = (await import('@src/services/wallet')).default;
        app.use(`${prefix}/service__wallet`, service_wallet);
    }

    if (services.includes('voucher')) {
        const service_voucher = (await import('@src/services/voucher')).default;
        app.use(`${prefix}/service__voucher`, service_voucher);
    }

    if (services.includes('customer')) {
        const service_customer = (await import('@src/services/customer')).default;
        app.use(`${prefix}/service__customer`, service_customer);
    }

    if (services.includes('customer_v1')) {
        const service_customer_v1 = (await import('@src/services/customer_v1')).default;
        app.use(`${prefix}/service__customer_v1`, service_customer_v1);
    }

    if (services.includes('bank')) {
        const service_bank = (await import('@src/services/bank')).default;
        app.use(`${prefix}/service__bank`, service_bank);
    }

    if (services.includes('post')) {
        const service_post = (await import('@src/services/post')).default;
        app.use(`${prefix}/service__post`, service_post);
    }

    if (services.includes('statistics')) {
        const service_statistics = (await import('./services/statistics')).default;
        app.use(`${prefix}/service__statistics`, service_statistics);
        const handleStatistics = (await import('./services/statistics/queue')).handleStatistics;
        handleStatistics();
    }

    // if (services.includes('post')) {
    //     const service_post = (await import('@src/services/post')).default;
    //     app.use(`${prefix}/service__post`, service_post);
    // }

    if (services.includes('check_in_out')) {
        const service__check_in_out = (await import('@src/services/check_in_out')).default;
        app.use(`${prefix}/service__check_in_out`, service__check_in_out);
    }

    if (services.includes('shop')) {
        const service__shop = (await import('@src/services/shop')).default;
        app.use(`${prefix}/service__shop`, service__shop);
    }

    if (services.includes('team')) {
        const service__team = (await import('@src/services/team')).default;
        app.use(`${prefix}/service__team`, service__team);
    }

    if (services.includes('product')) {
        const service__product = (await import('@src/services/product')).default;
        app.use(`${prefix}/service__product`, service__product);
    }
})();

app.listen(port, () => {
    console.log(`[server]: Server is running at http://localhost:${port}`);
});
