package com.apqp.pms.system.service;

import com.apqp.pms.common.BusinessException;
import com.apqp.pms.security.JwtUtil;
import com.apqp.pms.security.LoginUser;
import com.apqp.pms.system.dto.ChangePasswordRequest;
import com.apqp.pms.system.dto.LoginRequest;
import com.apqp.pms.system.dto.LoginResponse;
import com.apqp.pms.system.dto.UserInfo;
import com.apqp.pms.system.entity.*;
import com.apqp.pms.system.mapper.*;
import com.baomidou.mybatisplus.core.conditions.query.LambdaQueryWrapper;
import jakarta.servlet.http.HttpServletRequest;
import lombok.RequiredArgsConstructor;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.*;

@Service
@RequiredArgsConstructor
public class AuthService {

    private final SysUserMapper userMapper;
    private final SysRoleMapper roleMapper;
    private final SysMenuMapper menuMapper;
    private final SysDeptMapper deptMapper;
    private final SysLoginLogMapper loginLogMapper;
    private final PasswordEncoder passwordEncoder;
    private final JwtUtil jwtUtil;

    public LoginResponse login(LoginRequest req, HttpServletRequest http) {
        String ip = clientIp(http);
        String ua = Optional.ofNullable(http.getHeader("User-Agent")).map(s -> s.length() > 255 ? s.substring(0, 255) : s).orElse(null);

        SysUser user = userMapper.selectOne(new LambdaQueryWrapper<SysUser>()
                .eq(SysUser::getUsername, req.getUsername().trim()));
        if (user == null || !passwordEncoder.matches(req.getPassword(), user.getPassword())) {
            saveLog(req.getUsername(), ip, ua, false, "用户名或密码错误");
            throw new BusinessException("用户名或密码错误");
        }
        if (user.getStatus() == null || user.getStatus() != 1) {
            saveLog(req.getUsername(), ip, ua, false, "账号已停用");
            throw new BusinessException("账号已停用，请联系管理员");
        }
        List<SysRole> roles = roleMapper.selectByUserId(user.getId());
        if (roles.isEmpty()) {
            saveLog(req.getUsername(), ip, ua, false, "未分配角色");
            throw new BusinessException("该账号未分配角色，请联系管理员");
        }

        SysUser upd = new SysUser();
        upd.setId(user.getId());
        upd.setLastLoginTime(LocalDateTime.now());
        upd.setLastLoginIp(ip);
        userMapper.updateById(upd);
        saveLog(user.getUsername(), ip, ua, true, "登录成功");

        LoginUser lu = new LoginUser(user.getId(), user.getUsername(), user.getRealName(),
                roles.stream().map(SysRole::getCode).toList());
        return new LoginResponse(jwtUtil.generate(lu), jwtUtil.getExpireMillis());
    }

    public UserInfo getUserInfo(Long userId) {
        SysUser user = userMapper.selectById(userId);
        if (user == null || user.getStatus() != 1) {
            throw new BusinessException(401, "账号不存在或已停用");
        }
        UserInfo info = new UserInfo();
        info.setId(user.getId());
        info.setUsername(user.getUsername());
        info.setRealName(user.getRealName());
        info.setPosition(user.getPosition());
        info.setPhone(user.getPhone());
        info.setEmail(user.getEmail());
        info.setLastLoginTime(user.getLastLoginTime());
        if (user.getDeptId() != null) {
            SysDept dept = deptMapper.selectById(user.getDeptId());
            info.setDeptName(dept == null ? null : dept.getName());
        }
        info.setRoles(roleMapper.selectByUserId(userId));
        info.setMenus(buildTree(menuMapper.selectByUserId(userId)));
        return info;
    }

    public void changePassword(Long userId, ChangePasswordRequest req) {
        SysUser user = userMapper.selectById(userId);
        if (user == null || !passwordEncoder.matches(req.getOldPassword(), user.getPassword())) {
            throw new BusinessException("原密码不正确");
        }
        SysUser upd = new SysUser();
        upd.setId(userId);
        upd.setPassword(passwordEncoder.encode(req.getNewPassword()));
        userMapper.updateById(upd);
    }

    /** 扁平菜单 -> 树；目录下没有可见子菜单时不显示该目录 */
    private List<SysMenu> buildTree(List<SysMenu> list) {
        Map<Long, SysMenu> map = new LinkedHashMap<>();
        list.forEach(m -> map.put(m.getId(), m));
        List<SysMenu> roots = new ArrayList<>();
        for (SysMenu m : list) {
            SysMenu parent = map.get(m.getParentId());
            if (m.getParentId() == null || m.getParentId() == 0) {
                roots.add(m);
            } else if (parent != null) {
                parent.getChildren().add(m);
            }
        }
        Comparator<SysMenu> bySort = Comparator.comparing(m -> m.getSort() == null ? 0 : m.getSort());
        roots.sort(bySort);
        roots.forEach(r -> r.getChildren().sort(bySort));
        roots.removeIf(r -> "M".equals(r.getType()) && r.getChildren().isEmpty());
        return roots;
    }

    private void saveLog(String username, String ip, String ua, boolean success, String msg) {
        SysLoginLog log = new SysLoginLog();
        log.setUsername(username);
        log.setIp(ip);
        log.setUserAgent(ua);
        log.setSuccess(success ? 1 : 0);
        log.setMessage(msg);
        log.setLoginTime(LocalDateTime.now());
        loginLogMapper.insert(log);
    }

    private String clientIp(HttpServletRequest req) {
        String ip = req.getHeader("X-Forwarded-For");
        if (ip != null && !ip.isBlank()) {
            return ip.split(",")[0].trim();
        }
        return req.getRemoteAddr();
    }
}
