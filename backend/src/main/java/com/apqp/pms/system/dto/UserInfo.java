package com.apqp.pms.system.dto;

import com.apqp.pms.system.entity.SysMenu;
import com.apqp.pms.system.entity.SysRole;
import lombok.Data;

import java.time.LocalDateTime;
import java.util.List;

/**
 * 当前登录用户信息 + 角色 + 导航菜单树
 */
@Data
public class UserInfo {
    private Long id;
    private String username;
    private String realName;
    private String deptName;
    private String position;
    private String phone;
    private String email;
    private LocalDateTime lastLoginTime;
    private List<SysRole> roles;
    private List<SysMenu> menus;
}
