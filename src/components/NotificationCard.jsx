const NotificationCard = ({ notification }) => {
    return (
        <div style={{
            border: "1px solid #444",
            padding: "10px",
            margin: "10px 0",
            borderRadius: "6px"
        }}>
            <h4>{notification.Type || "No Title"}</h4>
            <p>{notification.Message || "No Message"}</p>
            <small>
                Type: {notification.Type} <br />
                {notification.Timestamp}
            </small>
        </div>
    );
};

export default NotificationCard;