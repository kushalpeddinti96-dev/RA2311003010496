const Filters = ({ setFilter }) => {
    const types = ["All", "Event", "Result", "Placement"];

    return (
        <div style={{ marginBottom: "20px" }}>
            <strong>Filter: </strong>
            {types.map(type => (
                <button
                    key={type}
                    onClick={() => setFilter(type)}
                    style={{ marginRight: "10px" }}
                >
                    {type}
                </button>
            ))}
        </div>
    );
};

export default Filters;