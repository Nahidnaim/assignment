import { io, Socket } from "socket.io-client"
import config from "../config"

let socket: Socket | null = null

export const connect = (): Socket => {
  if (!socket) {
    socket = io(config.SOCKET_URL, {
      transports: ["websocket"],
      upgrade: false,
    })
  }
  return socket
}

export const disconnect = (): void => {
  if (socket) {
    socket.disconnect()
    socket = null
  }
}

export const on = (event: string, callback: (data: unknown) => void): void => {
  if (socket) {
    socket.on(event, callback)
  }
}

export const off = (event: string): void => {
  if (socket) {
    socket.off(event)
  }
}

export const emit = (event: string, data?: unknown): void => {
  if (socket) {
    socket.emit(event, data)
  }
}

export const isConnected = (): boolean => {
  return socket?.connected || false
}

export const getSocket = (): Socket | null => {
  return socket
}
