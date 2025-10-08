import { Flex, Typography } from "antd"
import ConnectionStatus from "./ConnectionStatus"

const { Title } = Typography

interface DashboardHeaderProps {
  socketConnected: boolean
}

const DashboardHeader = ({ socketConnected }: DashboardHeaderProps) => {
  return (
    <Flex justify="space-between" align="center">
      <div className="dashboard__header">
        <Title level={2} className="mb-8">
          Response Dashboard
        </Title>
        <Title level={5} type="secondary">
          Real-time monitoring of API responses and user interactions
        </Title>
      </div>
      <ConnectionStatus isConnected={socketConnected} />
    </Flex>
  )
}

export default DashboardHeader
