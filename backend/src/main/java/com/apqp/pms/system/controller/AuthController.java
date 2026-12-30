package com.apqp.pms.system.controller;

import com.apqp.pms.common.Result;
import com.apqp.pms.security.SecurityUtils;
import com.apqp.pms.system.dto.ChangePasswordRequest;
import com.apqp.pms.system.dto.LoginRequest;
import com.apqp.pms.system.dto.LoginResponse;
import com.apqp.pms.system.dto.UserInfo;
import com.apqp.pms.system.service.AuthService;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
@RequiredArgsConstructor
public class AuthController {

    private final AuthService authService;

    /** 登录：校验账号密码，返回 JWT */
    @PostMapping("/login")
    public Result<LoginResponse> login(@Valid @RequestBody LoginRequest req, HttpServletRequest http) {
        return Result.ok(authService.login(req, http));
    }

    /** 当前用户信息、角色与导航菜单 */
    @GetMapping("/info")
    public Result<UserInfo> info() {
        return Result.ok(authService.getUserInfo(SecurityUtils.currentUserId()));
    }

    /** 修改密码 */
    @PostMapping("/password")
    public Result<Void> changePassword(@Valid @RequestBody ChangePasswordRequest req) {
        authService.changePassword(SecurityUtils.currentUserId(), req);
        return Result.ok();
    }

    /** 退出登录（JWT 无状态，前端清除 token 即可） */
    @PostMapping("/logout")
    public Result<Void> logout() {
        return Result.ok();
    }
}
