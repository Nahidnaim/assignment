import { Flex } from "antd"
import { useEffect, useState } from "react"
import DashboardHeader from "../components/DashboardHeader"
import ResponseTable from "../components/ResponseTable"
import Stats from "../components/Stats"
import { connect, off } from "../services/socket"
import { useGetResponsesQuery } from "../store/apiSlice"
import type { TableParams } from "../types"

const Dashboard = () => {
  const [tableParams, setTableParams] = useState<TableParams>({
    pagination: {
      current: 1,
      pageSize: 10,
    },
  })
  const [socketConnected, setSocketConnected] = useState(false)

  const { data, isLoading, refetch } = useGetResponsesQuery({
    page: tableParams.pagination?.current || 1,
    limit: tableParams.pagination?.pageSize || 10,
  })

  useEffect(() => {
    // Connect to socket
    const socket = connect()

    socket.on("connect", () => {
      setSocketConnected(true)
    })

    socket.on("disconnect", () => {
      setSocketConnected(false)
    })

    // Listen for new data updates
    socket.on("newData", () => {
      refetch()
    })

    return () => {
      off("connect")
      off("disconnect")
      off("newData")
    }
  }, [refetch])

  const handleTableChange = (pagination: TableParams["pagination"]) => {
    setTableParams({
      pagination,
    })
  }

  return (
    <Flex gap={24} vertical>
      <DashboardHeader socketConnected={socketConnected} />

      <Stats data={data} />

      <ResponseTable
        data={data}
        isLoading={isLoading}
        tableParams={tableParams}
        onTableChange={handleTableChange}
      />
    </Flex>
  )
}

export default Dashboard
