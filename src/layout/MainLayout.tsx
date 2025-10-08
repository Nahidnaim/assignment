import {
  DashboardOutlined,
  ShoppingOutlined,
  UserOutlined,
} from "@ant-design/icons"
import { Layout as AntLayout, Menu } from "antd"
import { Outlet, useLocation, useNavigate } from "react-router-dom"

const { Sider, Content, Header } = AntLayout

const Layout = () => {
  const navigate = useNavigate()
  const location = useLocation()

  const menuItems = [
    {
      key: "/",
      icon: <DashboardOutlined />,
      label: "Dashboard",
    },
    {
      key: "/users",
      icon: <UserOutlined />,
      label: "Users",
    },
    {
      key: "/products",
      icon: <ShoppingOutlined />,
      label: "Products",
    },
  ]

  const handleMenuClick = ({ key }: { key: string }) => {
    navigate(key)
  }

  return (
    <AntLayout>
      <Sider className="app-sidebar" theme="dark">
        <div className="app-logo">BizScout Dashboard</div>
        <Menu
          theme="dark"
          mode="inline"
          selectedKeys={[location.pathname]}
          items={menuItems}
          onClick={handleMenuClick}
        />
      </Sider>
      <AntLayout style={{ marginLeft: 200 }}>
        <Header className="app-header"></Header>
        <Content className="app-content">
          <div className="app-content-inner">
            <Outlet />
          </div>
        </Content>
      </AntLayout>
    </AntLayout>
  )
}

export default Layout
