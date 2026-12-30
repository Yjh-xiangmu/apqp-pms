package com.apqp.pms.security;

import lombok.AllArgsConstructor;
import lombok.Data;

import java.util.List;

/**
 * 当前登录用户（从 JWT 中解析，存放在 SecurityContext）
 */
@Data
@AllArgsConstructor
public class LoginUser {
    private Long userId;
    private String username;
    private String realName;
    private List<String> roles;
}
