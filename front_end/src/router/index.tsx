import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import Signup from '@src/screen/Signup';
import Signin from '@src/screen/Signin';
import Signout from '@src/screen/Signout';
import ForgetPassword from '@src/screen/ForgetPassword';
import Home_V1 from '@src/screen/Home_V1';
import Message1 from '@src/screen/Message_V1';
import SupportRoom from '@src/screen/SupportRoom';
import Note from '@src/screen/Note';
import Profile from '@src/screen/Profile';
import NotFoundPage from '@src/screen/NotFoundPage';
import Oa from '@src/screen/Oa';
import OaSetting from '@src/screen/OaSetting';
import Order from '@src/screen/Order';
import AccountReceiveMessage from '@src/screen/AccountReceiveMessage';
import ManageAgent from '@src/screen/ManageAgent';
import Member from '@src/screen/Member';
import Member_V1 from '@src/screen/Member_V1';
import Wallet from '@src/screen/Wallet';
import Zns from '@src/screen/Zns';
import ZnsDetail from '@src/screen/ZnsDetail';
import Bank from '@src/screen/Bank';
import Post from '@src/screen/Post';
import RegisterPost from '@src/screen/RegisterPost';
import Leave from '@src/screen/Leave';
import CheckInOut from '@src/screen/CheckInOut';
import DashBoard from '@src/screen/DashBoard';
import CheckInOutManager from '@src/screen/CheckInOutManager';
import Shop from '@src/screen/Shop';
import Team from '@src/screen/Team';
import TeamDetail from '@src/screen/TeamDetail';
import Order_V1 from '@src/screen/Order_V1';
import Product from '@src/screen/Product';
import ProductCreate from '@src/screen/ProductCreate';
import ProductDetail from '@src/screen/ProductDetail';
import ProductEdit from '@src/screen/ProductEdit';
import ProductCodeCreate from '@src/screen/ProductCodeCreate';
import MyAdmin from '@src/screen/MyAdmin';
import MyAdminDetail from '@src/screen/MyAdminDetail';
import { route_enum } from './type';

const router = createBrowserRouter(
    [
        { path: route_enum.SIGNUP, element: <Signup /> },
        { path: route_enum.SIGNIN, element: <Signin /> },
        { path: route_enum.SIGNOUT, element: <Signout /> },
        { path: route_enum.FORGET_PASSWORD, element: <ForgetPassword /> },
        { path: route_enum.HOME, element: <Home_V1 /> },
        { path: route_enum.MESSAGE1 + '/:id', element: <Message1 /> },
        { path: route_enum.SUPPORT_ROOM, element: <SupportRoom /> },
        { path: route_enum.NOTE, element: <Note /> },
        { path: route_enum.PROFILE, element: <Profile /> },
        { path: route_enum.OA, element: <Oa /> },
        { path: route_enum.OA_SETTING + '/:id', element: <OaSetting /> },
        { path: route_enum.ORDER, element: <Order /> },
        { path: route_enum.ACCOUNT_RECEIVE_MESSAGE, element: <AccountReceiveMessage /> },
        { path: route_enum.MANAGE_AGENT, element: <ManageAgent /> },
        { path: route_enum.MEMBER, element: <Member /> },
        { path: route_enum.MEMBER_V1, element: <Member_V1 /> },
        { path: route_enum.WALLET, element: <Wallet /> },
        { path: route_enum.ZNS, element: <Zns /> },
        { path: route_enum.ZNS_DETAIL + '/:id', element: <ZnsDetail /> },
        { path: route_enum.BANK, element: <Bank /> },
        { path: route_enum.POST, element: <Post /> },
        { path: route_enum.REGISTER_POST, element: <RegisterPost /> },
        { path: route_enum.LEAVE, element: <Leave /> },
        { path: route_enum.CHECK_IN_OUT, element: <CheckInOut /> },
        { path: route_enum.DASH_BOARD, element: <DashBoard /> },
        { path: route_enum.CHECK_IN_OUT_MANAGER, element: <CheckInOutManager /> },
        { path: route_enum.SHOP, element: <Shop /> },
        { path: route_enum.TEAM, element: <Team /> },
        { path: route_enum.TEAM_DETAIL + '/:id', element: <TeamDetail /> },
        { path: route_enum.ORDER_V1, element: <Order_V1 /> },
        { path: route_enum.PRODUCT, element: <Product /> },
        { path: route_enum.CREATE_PRODUCT, element: <ProductCreate /> },
        { path: route_enum.PRODUCT_DETAIL + '/:id', element: <ProductDetail /> },
        { path: route_enum.EDIT_PRODUCT + '/:id', element: <ProductEdit /> },
        { path: route_enum.CREATE_PRODUCT_CODE, element: <ProductCodeCreate /> },
        { path: route_enum.ADMIN, element: <MyAdmin /> },
        { path: route_enum.ADMIN_DETAIL + '/:id', element: <MyAdminDetail /> },
        { path: '*', element: <NotFoundPage /> }, // Trang 404
    ],
    {
        future: { v7_startTransition: true } as any,
    }
);

export default function AppRouter() {
    return <RouterProvider router={router} />;
}
