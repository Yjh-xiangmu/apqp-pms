package com.apqp.pms.system.dto;

import lombok.AllArgsConstructor;
import lombok.Data;

@Data
@AllArgsConstructor
public class LoginResponse {
    private String token;
    /** 有效期（毫秒） */
    private long expiresIn;
}
