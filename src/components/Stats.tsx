import { Card, Col, Row, Statistic } from "antd"
import { getStatsData } from "../data/statsConfig"
import type { ApiResponse } from "../types"

interface StatsProps {
  data?: ApiResponse
}

const Stats = ({ data }: StatsProps) => {
  const statsData = getStatsData(data)

  return (
    <Row gutter={[16, 16]}>
      {statsData.map((stat, index) => (
        <Col key={index} xs={24} sm={12} lg={6}>
          <Card key={index}>
            <Statistic
              title={stat.title}
              value={stat.value}
              precision={stat.precision}
            />
          </Card>
        </Col>
      ))}
    </Row>
  )
}

export default Stats
