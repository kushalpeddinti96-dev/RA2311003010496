import { useEffect, useState } from "react";
import { fetchNotifications } from "../api/notifications";
import NotificationCard from "./NotificationCard";

const NotificationList = ({ filter }) => {
    const [notifications, setNotifications] = useState([]);
    const [page, setPage] = useState(1);

    useEffect(() => {
        loadData();
    }, [filter, page]);

    const loadData = async () => {
        try {
            const data = await fetchNotifications({
                type: filter === "All" ? "" : filter,
                page,
                limit: 10,
            });

            setNotifications(data || []);
        } catch (err) {
            console.error(err);
            setNotifications([]);
        }
    };

    return (
        <div>
            {notifications.length === 0 ? (
                <p>No notifications</p>
            ) : (
                notifications.map((n, i) => (
                    <NotificationCard key={i} notification={n} />
                ))
            )}

            <div style={{ marginTop: "20px" }}>
                <button onClick={() => setPage(p => Math.max(1, p - 1))}>Prev</button>
                <span style={{ margin: "0 10px" }}>Page {page}</span>
                <button onClick={() => setPage(p => p + 1)}>Next</button>
            </div>
        </div>
    );
};

export default NotificationList;