"use client"
import { Layout } from "antd";
const { Content } = Layout;
import { SiderComponent, HeaderComponent } from "./exportComponents"
import { useApp } from "@/contexts/AppContext";

type AppLayoutType = {
    children: React.ReactNode
}

function AppLayout({ children }: AppLayoutType) {
    const { theme, THEME_DATA } = useApp()

    return (
        <Layout style={{ minHeight: "100vh"  }}>
            <SiderComponent />

            <Layout style={{ backgroundColor: THEME_DATA.colors.secondary }}>
                <HeaderComponent />
                <Content style={{ padding: "2rem 2rem 0", backgroundColor: THEME_DATA.colors.secondary }}>{ children }</Content>
                {/* <FooterComponent /> */}
            </Layout>
        </Layout>
    )
}

export default AppLayout
