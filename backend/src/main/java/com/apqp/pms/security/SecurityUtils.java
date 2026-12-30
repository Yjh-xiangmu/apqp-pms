package com.apqp.pms.security;

import com.apqp.pms.common.BusinessException;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;

public final class SecurityUtils {
    private SecurityUtils() {
    }

    public static LoginUser currentUser() {
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        if (auth != null && auth.getPrincipal() instanceof LoginUser u) {
            return u;
        }
        throw new BusinessException(401, "未登录");
    }

    public static Long currentUserId() {
        return currentUser().getUserId();
    }
}
