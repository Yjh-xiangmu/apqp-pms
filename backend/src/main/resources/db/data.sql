-- =========================================================
-- 初始化数据（INSERT IGNORE：已存在的记录不会被覆盖）
-- 所有演示账号初始密码：123456
-- =========================================================

-- 部门
INSERT IGNORE INTO sys_dept (id, parent_id, name, sort) VALUES
(1, 0, '总经办', 1),
(2, 0, '项目管理部', 2),
(3, 0, '研发部', 3),
(4, 0, '工艺部', 4),
(5, 0, '质量部', 5),
(6, 0, '生产部', 6),
(7, 0, '采购部', 7),
(8, 0, '信息部', 8);

-- 角色
INSERT IGNORE INTO sys_role (id, code, name, description, sort) VALUES
(1, 'admin',    '系统管理员', '系统配置、基础数据、用户权限管理', 1),
(2, 'pm',       '项目经理',   '立项、编制计划、跟踪进度、发起阶段门评审', 2),
(3, 'member',   '项目成员',   '执行任务、上传交付物、填报进度（研发/工艺/质量/采购/生产）', 3),
(4, 'approver', '审批人',     '交付物审批、阶段门评审决策', 4),
(5, 'manager',  '管理层',     '查看项目组合看板、预警与报表', 5);

-- 用户（密码均为 123456，BCrypt 加密）
INSERT IGNORE INTO sys_user (id, username, password, real_name, dept_id, position, phone, email) VALUES
(1, 'admin',      '$2b$10$nIkRr4//xMtI9gz7/TlEz.BTTle2XE/C..BTXTvAyewYflCv0U6UC', '系统管理员', 8, '系统管理员', '13800000001', 'admin@apqp.com'),
(2, 'pm01',       '$2b$10$nIkRr4//xMtI9gz7/TlEz.BTTle2XE/C..BTXTvAyewYflCv0U6UC', '张伟',       2, '项目经理',   '13800000002', 'zhangwei@apqp.com'),
(3, 'member01',   '$2b$10$nIkRr4//xMtI9gz7/TlEz.BTTle2XE/C..BTXTvAyewYflCv0U6UC', '李娜',       3, '产品工程师', '13800000003', 'lina@apqp.com'),
(4, 'member02',   '$2b$10$nIkRr4//xMtI9gz7/TlEz.BTTle2XE/C..BTXTvAyewYflCv0U6UC', '陈刚',       4, '工艺工程师', '13800000004', 'chengang@apqp.com'),
(5, 'approver01', '$2b$10$nIkRr4//xMtI9gz7/TlEz.BTTle2XE/C..BTXTvAyewYflCv0U6UC', '王强',       5, '质量经理',   '13800000005', 'wangqiang@apqp.com'),
(6, 'manager01',  '$2b$10$nIkRr4//xMtI9gz7/TlEz.BTTle2XE/C..BTXTvAyewYflCv0U6UC', '赵明',       1, '总经理',     '13800000006', 'zhaoming@apqp.com');

INSERT IGNORE INTO sys_user_role (user_id, role_id) VALUES
(1, 1), (2, 2), (3, 3), (4, 3), (5, 4), (6, 5);

-- 导航菜单（type: M=目录 C=页面；icon 为 Element Plus 图标名）
INSERT IGNORE INTO sys_menu (id, parent_id, name, path, icon, type, sort) VALUES
(1,  0,  '工作台',     '/workbench',               'HomeFilled',     'C', 1),
(2,  0,  '项目看板',   '/dashboard',               'DataBoard',      'C', 2),
(10, 0,  '项目管理',   NULL,                       'Folder',         'M', 3),
(11, 10, '项目列表',   '/project/list',            'List',           'C', 1),
(12, 10, '立项申请',   '/project/apply',           'DocumentAdd',    'C', 2),
(20, 0,  '审批中心',   '/approval',                'Stamp',          'C', 4),
(30, 0,  '交付物库',   '/deliverable',             'Files',          'C', 5),
(40, 0,  '阶段门评审', '/gate',                    'Flag',           'C', 6),
(50, 0,  '问题清单',   '/issue',                   'Warning',        'C', 7),
(60, 0,  '预警中心',   '/alert',                   'Bell',           'C', 8),
(70, 0,  '基础数据',   NULL,                       'Coin',           'M', 9),
(71, 70, '客户管理',   '/basedata/customer',       'OfficeBuilding', 'C', 1),
(72, 70, '零件管理',   '/basedata/part',           'Box',            'C', 2),
(73, 70, '项目模板',   '/basedata/template',       'Tickets',        'C', 3),
(74, 70, '交付物类型', '/basedata/deliverable-type','Document',      'C', 4),
(75, 70, '审批流配置', '/basedata/flow',           'Share',          'C', 5),
(80, 0,  '系统管理',   NULL,                       'Setting',        'M', 10),
(81, 80, '用户管理',   '/system/user',             'User',           'C', 1),
(82, 80, '角色管理',   '/system/role',             'UserFilled',     'C', 2),
(83, 80, '部门管理',   '/system/dept',             'Operation',      'C', 3),
(84, 80, '登录日志',   '/system/login-log',        'Memo',           'C', 4);

-- 角色-菜单
-- 系统管理员：全部
INSERT IGNORE INTO sys_role_menu (role_id, menu_id) SELECT 1, id FROM sys_menu;
-- 项目经理
INSERT IGNORE INTO sys_role_menu (role_id, menu_id) VALUES
(2,1),(2,2),(2,10),(2,11),(2,12),(2,20),(2,30),(2,40),(2,50),(2,60);
-- 项目成员
INSERT IGNORE INTO sys_role_menu (role_id, menu_id) VALUES
(3,1),(3,2),(3,10),(3,11),(3,30),(3,50),(3,60);
-- 审批人
INSERT IGNORE INTO sys_role_menu (role_id, menu_id) VALUES
(4,1),(4,2),(4,10),(4,11),(4,20),(4,30),(4,40),(4,50);
-- 管理层
INSERT IGNORE INTO sys_role_menu (role_id, menu_id) VALUES
(5,1),(5,2),(5,10),(5,11),(5,20),(5,40),(5,50),(5,60);
