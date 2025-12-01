"use client"
import { useApp } from "@/contexts/AppContext";
import { capitalize } from "@/utils/function";
import { Avatar, Button, Layout, Menu } from "antd";
import { usePathname, useRouter } from "next/navigation";
import { UserOutlined } from '@ant-design/icons';
const { Sider } = Layout;

function SiderComponent() {
    const router = useRouter()
    const pathname = usePathname()
    const { theme, THEME_DATA, toggleTheme, userName, isLoggedIn, login, logout } = useApp()

    const items = [
        {
            key: '/dashboard',
            label: 'Dashboard',
        },
        {
            key: '/students',
            label: 'Students',
        },
    ];

    return (
        <Sider width="15%" style={{ backgroundColor: THEME_DATA.colors.primary, padding: "1rem" }}>
            <div className="flex flex-col justify-between h-full">
                <div>
                    <div className="flex items-center mb-6 gap-4">
                        <Avatar style={{ backgroundColor: '#87d068' }} icon={<UserOutlined />} size="large" />

                        <div>
                            <h2 className="font-bold" style={{ color: THEME_DATA.fontColors.primary }}>{ userName || "Guest" }</h2>
                            <p className="text-xs" style={{ color: THEME_DATA.fontColors.secondary }}>{ isLoggedIn ? "Logged In" : "Log In"}</p>
                        </div>
                    </div>
                    
                    <Menu
                        defaultSelectedKeys={[pathname]}
                        mode="inline"
                        items={items}
                        onClick={(e) => router.push(`${e.keyPath}`)}
                        style={{ backgroundColor: THEME_DATA.colors.primary, color: THEME_DATA.fontColors.primary }}
                    />
                </div>

                <div className="flex flex-col gap-2">
                    <Button onClick={toggleTheme}>Change theme to { theme === "light" ? "dark" : "light" }</Button>

                    {
                        isLoggedIn ? 
                        <Button type="primary" danger onClick={logout}>Log Out</Button>
                        :
                        <Button type="primary" onClick={() => login("Admin User")}>Log In</Button>
                    }
                </div>
            </div>
        </Sider>
    )
}

export default SiderComponent
