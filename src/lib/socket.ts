import{io ,type Socket } from "socket.io-client"
let socket:Socket | null =null;
let activeToken:string | null =null;

const baseUrl=import.meta.env.VITE_SERVER_URL;

export const connectStaffSocket = (token: string): Socket => {
    if (!token) {
        throw new Error("Staff authentication token is required");
    }

    // Reuse the existing connection if the token hasn't changed.
    if (socket && activeToken === token) {
        if (!socket.connected) {
            socket.connect();
        }
        // console.log("Socket connected");
        
        return socket;
    }

    // Disconnect an old connection if the token has changed.
    if (socket) {
        socket.disconnect();
        socket = null;
    }

    activeToken = token;

    socket = io(baseUrl, {
        auth: {
            token,
        },
        autoConnect: false,
        reconnection: true,
        reconnectionAttempts: 5,
        reconnectionDelay: 1000,
    });

    socket.on("connect", () => {
        console.log("Dresto staff socket connected:", socket?.id);
    });

    socket.on("connect_error", (error) => {
        console.error("Staff socket connection error:", error.message);
    });

    socket.on("disconnect", (reason) => {
        console.log("Staff socket disconnected:", reason);
    });

    socket.connect();

    return socket;
};

export const getStaffSocket = (): Socket | null => {
    return socket;
};

export const disconnectStaffSocket = (): void => {
    if (socket) {
        socket.removeAllListeners();
        socket.disconnect();
        socket = null;
    }

    activeToken = null;
};