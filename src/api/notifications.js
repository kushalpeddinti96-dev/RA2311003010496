import { Log } from "../utils/logger";

const BASE_URL = import.meta.env.VITE_BASE_URL;
const TOKEN = import.meta.env.VITE_ACCESS_TOKEN;

export const fetchNotifications = async ({ type = "", page = 1, limit = 10 }) => {
    try {
        Log("stage2", "INFO", "api", "Fetching notifications");

        const params = new URLSearchParams();
        if (type) params.append("type", type);
        params.append("page", page);
        params.append("limit", limit);

        const url = `${BASE_URL}/notifications?${params.toString()}`;

        const response = await fetch(url, {
            headers: {
                Authorization: `Bearer ${TOKEN.trim()}`,
                "Content-Type": "application/json",
            },
        });

        if (!response.ok) {
            throw new Error(`Error ${response.status}`);
        }

        const data = await response.json();

        // ✅ FIX: extract notifications array
        const notifications = data?.notifications || [];

        Log("stage2", "INFO", "api", `Received ${notifications.length} notifications`);

        return notifications;  // ✅ MUST return array
    } catch (err) {
        Log("stage2", "ERROR", "api", err.message);
        throw err;
    }
};