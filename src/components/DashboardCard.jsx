function DashboardCard({label, title, description}) {
    return (
        <article className={"dashboard-card"}>
            {label && <span>{label}</span>}
            <h3>{title}</h3>
            <p>{description}</p>
        </article>
    )
}

export default DashboardCard