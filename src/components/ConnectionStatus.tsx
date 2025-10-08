import { Tag } from "antd"

interface ConnectionStatusProps {
  isConnected: boolean
}

const ConnectionStatus = ({ isConnected }: ConnectionStatusProps) => {
  return (
    <div className="app__header-status">
      {isConnected ? (
        <Tag color="success">Connected</Tag>
      ) : (
        <Tag color="error">Disconnected</Tag>
      )}
    </div>
  )
}

export default ConnectionStatus
