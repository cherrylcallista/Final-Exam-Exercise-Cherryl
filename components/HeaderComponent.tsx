"use client"
import { useApp } from "@/contexts/AppContext";
import { Layout } from "antd";
import { usePathname } from "next/navigation";
const { Header } = Layout;

function HeaderComponent() {
    const path = usePathname()
    const { THEME_DATA } = useApp()

    function heading() {
        if ( path === "/dashboard" ) {
            return "Dashboard"
        } else if ( path.includes("students") ) {
            if ( path.split("/")[2] ) {
                return `Student Details - ID ${ path.split("/")[2] }`
            } else {
                return "Students"
            }
        }
    }

    return (
        <Header style={{ backgroundColor: THEME_DATA.colors.secondary, marginLeft: "-0.75rem", marginTop: "1rem" }}>
            <span className="font-bold text-2xl" style={{ color: THEME_DATA.fontColors.primary }}>{ heading() }</span>
        </Header>
    )
}

export default HeaderComponent
