import type { TableColumnsType } from "antd"
import { Space, Table, Tag, Typography } from "antd"
import type { ApiResponse, ResponseData, TableParams } from "../types"

const { Text } = Typography

interface ResponseTableProps {
  data?: ApiResponse
  isLoading: boolean
  tableParams: TableParams
  onTableChange: (pagination: TableParams["pagination"]) => void
}

const ResponseTable = ({
  data,
  isLoading,
  tableParams,
  onTableChange,
}: ResponseTableProps) => {
  const columns: TableColumnsType<ResponseData> = [
    {
      title: "Timestamp",
      dataIndex: "timestamp",
      key: "timestamp",
      width: 180,
      render: (timestamp: string) => (
        <Text>{new Date(timestamp).toLocaleString()}</Text>
      ),
      defaultSortOrder: "descend",
    },
    {
      title: "User",
      key: "user",
      width: 200,
      render: (_, record) => (
        <Space direction="vertical" size="small">
          <Text strong>{record.payload.user.name}</Text>
          <Text type="secondary" style={{ fontSize: "12px" }}>
            {record.payload.user.email}
          </Text>
        </Space>
      ),
    },
    {
      title: "Product",
      key: "product",
      width: 250,
      render: (_, record) => (
        <Space direction="vertical" size="small">
          <Text strong>{record.payload.product.name}</Text>
          <Space>
            <Tag color={record.payload.product.inStock ? "green" : "red"}>
              {record.payload.product.inStock ? "In Stock" : "Out of Stock"}
            </Tag>
            <Text type="secondary">${record.payload.product.price}</Text>
          </Space>
        </Space>
      ),
    },
    {
      title: "Category",
      dataIndex: ["payload", "product", "category"],
      key: "category",
      width: 120,
      render: (category: string) => <Tag color="blue">{category}</Tag>,
    },
    {
      title: "Rating",
      dataIndex: ["payload", "product", "rating"],
      key: "rating",
      width: 100,
      render: (rating: number) => (
        <Text>{rating ? `⭐ ${rating.toFixed(1)}` : "N/A"}</Text>
      ),
    },
    {
      title: "User Location",
      key: "location",
      width: 180,
      render: (_, record) => (
        <Text type="secondary">
          {record.payload.user.address.city},{" "}
          {record.payload.user.address.country}
        </Text>
      ),
    },
  ]

  return (
    <div className="dashboard__table">
      <Table
        columns={columns}
        dataSource={data?.data || []}
        rowKey="_id"
        loading={isLoading}
        pagination={{
          current: tableParams.pagination?.current,
          pageSize: tableParams.pagination?.pageSize,
          total: data?.pagination.total,
          showSizeChanger: true,
          showQuickJumper: true,
          showTotal: (total, range) =>
            `${range[0]}-${range[1]} of ${total} items`,
        }}
        onChange={onTableChange}
        scroll={{ x: 1200 }}
        size="middle"
      />
    </div>
  )
}

export default ResponseTable
