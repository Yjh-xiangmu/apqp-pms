package com.apqp.pms.system.mapper;

import com.apqp.pms.system.entity.SysMenu;
import com.baomidou.mybatisplus.core.mapper.BaseMapper;
import org.apache.ibatis.annotations.Select;

import java.util.List;

public interface SysMenuMapper extends BaseMapper<SysMenu> {

    /** 查询用户（所有角色合并）可访问的菜单 */
    @Select("SELECT DISTINCT m.* FROM sys_menu m " +
            "JOIN sys_role_menu rm ON rm.menu_id = m.id " +
            "JOIN sys_user_role ur ON ur.role_id = rm.role_id " +
            "JOIN sys_role r ON r.id = ur.role_id AND r.status = 1 AND r.deleted = 0 " +
            "WHERE ur.user_id = #{userId} AND m.status = 1 ORDER BY m.parent_id, m.sort")
    List<SysMenu> selectByUserId(Long userId);
}
