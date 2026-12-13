import express, { Router, Request, Response } from 'express';
import dotenv from 'dotenv';
import authentication from '@src/auth';
import { authOtpFirebaseMiddleware } from '@src/otp';
import Handle_Signup from './handle/Signup';
import Handle_Signin from './handle/Signin';
import Handle_Signout from './handle/Signout';
import Handle_Create_Reply_Account from './handle/Create_Reply_Account';
import Handle_Create_Account_Receive_Message from './handle/Create_Account_Receive_Message';
import Handle_Update_Account_Receive_Message from './handle/Update_Account_Receive_Message';
import Handle_Add_Member_V1 from './handle/Add_Member_V1';
import Handle_Create_Account_Information from './handle/Create_Account_Information';
import Handle_Edit_Infor_Account from './handle/Edit_Infor_Account';
import Handle_Forget_Password from './handle/Forget_Password';
import Handle_Add_Your_Recommend from './handle/Add_Your_Recommend';
import Handle_Leave_All_Account_Receive_Message from './handle/Leave_All_Account_Receive_Message';
import Handle_Leave_Admin from './handle/Leave_Admin';

// my_admin
import Handle_Admin_Create_Invitation from './handle/Admin_Create_Invitation';
import Handle_Admin_Cancel_Invitation from './handle/Admin_Cancel_Invitation';
import Handle_Member_Join from './handle/Member_Join';
import Handle_Member_Refuse from './handle/Member_Refuse';
import Handle_Admin_Require_Leave from './handle/Admin_Require_Leave';
import Handle_Admin_Cancel_Require_Leave from './handle/Admin_Cancel_Require_Leave';
import Handle_Member_Require_Resignation from './handle/Member_Require_Resignation';
import Handle_Member_Cancel_Require_Resignation from './handle/Member_Cancel_Require_Resignation';
import Handle_Member_Agree_Require_Leave from './handle/Member_Agree_Require_Leave';
import Handle_Admin_Agree_Require_Resignation from './handle/Admin_Agree_Require_Resignation';

dotenv.config();

const router_mutate_account: Router = express.Router();
const handle_signup = new Handle_Signup();
const handle_signin = new Handle_Signin();
const handle_signout = new Handle_Signout();
const handle_create_reply_account = new Handle_Create_Reply_Account();
const handle_create_account_receive_message = new Handle_Create_Account_Receive_Message();
const handle_update_account_receive_message = new Handle_Update_Account_Receive_Message();
const handle_add_member_v1 = new Handle_Add_Member_V1();
const handle_create_account_information = new Handle_Create_Account_Information();
const handle_edit_infor_account = new Handle_Edit_Infor_Account();
const handle_forget_password = new Handle_Forget_Password();
const handle_add_your_recommend = new Handle_Add_Your_Recommend();
const handle_leave_all_account_receive_message = new Handle_Leave_All_Account_Receive_Message();
const handle_leave_admin = new Handle_Leave_Admin();

// my_admin
const handle_admin_create_invitation = new Handle_Admin_Create_Invitation();
const handle_admin_cancel_invitation = new Handle_Admin_Cancel_Invitation();
const handle_member_join = new Handle_Member_Join();
const handle_member_refuse = new Handle_Member_Refuse();
const handle_admin_require_leave = new Handle_Admin_Require_Leave();
const handle_admin_cancel_require_leave = new Handle_Admin_Cancel_Require_Leave();
const handle_member_require_resignation = new Handle_Member_Require_Resignation();
const handle_member_cancel_require_resignation = new Handle_Member_Cancel_Require_Resignation();
const handle_member_agree_require_leave = new Handle_Member_Agree_Require_Leave();
const handle_admin_agree_require_resignation = new Handle_Admin_Agree_Require_Resignation();

router_mutate_account.post('/', (_: Request, res: Response) => {
    res.send('(POST) Express + TypeScript Server: router_mutate_account');
});

router_mutate_account.post(
    '/signup',
    handle_signup.is_Account_Check_User_Name,
    handle_signup.is_Account_Check_Phone,
    authOtpFirebaseMiddleware,
    handle_signup.main
);

router_mutate_account.post('/signin', handle_signin.main);

router_mutate_account.post('/signout', handle_signout.main);

router_mutate_account.post(
    '/create_reply_account',
    authentication,
    handle_create_reply_account.setup,
    handle_create_reply_account.get_Zalo_Oa_Id,
    handle_create_reply_account.main
);

router_mutate_account.post(
    '/create_account_receive_message',
    authentication,
    handle_create_account_receive_message.setup,
    handle_create_account_receive_message.main
);

router_mutate_account.post(
    '/update_account_receive_message',
    authentication,
    handle_update_account_receive_message.setup,
    handle_update_account_receive_message.main
);

router_mutate_account.post('/add_member_v1', authentication, handle_add_member_v1.setup, handle_add_member_v1.main);

router_mutate_account.post(
    '/create_account_information',
    authentication,
    handle_create_account_information.setup,
    handle_create_account_information.main
);

router_mutate_account.post(
    '/edit_infor_account',
    authentication,
    handle_edit_infor_account.setup,
    handle_edit_infor_account.main
);

router_mutate_account.post('/forget_password', authOtpFirebaseMiddleware, handle_forget_password.main);

router_mutate_account.post('/add_your_recommend', handle_add_your_recommend.setup, handle_add_your_recommend.main);

router_mutate_account.patch(
    '/leave_all_account_receive_message',
    authentication,
    handle_leave_all_account_receive_message.setup,
    handle_leave_all_account_receive_message.main
);

router_mutate_account.patch('/leave_admin', authentication, handle_leave_admin.setup, handle_leave_admin.main);

// my_admin
router_mutate_account.patch(
    '/admin_create_invitation',
    authentication,
    handle_admin_create_invitation.setup,
    handle_admin_create_invitation.main
);

router_mutate_account.patch(
    '/admin_cancel_invitation',
    authentication,
    handle_admin_cancel_invitation.setup,
    handle_admin_cancel_invitation.main
);

router_mutate_account.patch('/member_join', authentication, handle_member_join.setup, handle_member_join.main);

router_mutate_account.patch('/member_refuse', authentication, handle_member_refuse.setup, handle_member_refuse.main);

router_mutate_account.patch(
    '/admin_require_leave',
    authentication,
    handle_admin_require_leave.setup,
    handle_admin_require_leave.main
);

router_mutate_account.patch(
    '/admin_cancel_require_leave',
    authentication,
    handle_admin_cancel_require_leave.setup,
    handle_admin_cancel_require_leave.main
);

router_mutate_account.patch(
    '/member_require_resignation',
    authentication,
    handle_member_require_resignation.setup,
    handle_member_require_resignation.main
);

router_mutate_account.patch(
    '/member_cancel_require_resignation',
    authentication,
    handle_member_cancel_require_resignation.setup,
    handle_member_cancel_require_resignation.main
);

router_mutate_account.patch(
    '/member_agree_require_leave',
    authentication,
    handle_member_agree_require_leave.setup,
    handle_member_agree_require_leave.main
);

router_mutate_account.patch(
    '/admin_agree_require_resignation',
    authentication,
    handle_admin_agree_require_resignation.setup,
    handle_admin_agree_require_resignation.main
);

export default router_mutate_account;
