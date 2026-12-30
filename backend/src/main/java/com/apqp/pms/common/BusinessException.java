package com.apqp.pms.common;

import lombok.Getter;

/**
 * 业务异常，抛出后由全局异常处理器转为 Result 返回
 */
@Getter
public class BusinessException extends RuntimeException {
    private final int code;

    public BusinessException(String message) {
        this(400, message);
    }

    public BusinessException(int code, String message) {
        super(message);
        this.code = code;
    }
}
