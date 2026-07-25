function Card({
    title,
    dep,
    css,
    icon
}) {
    return (
        <div
            className={`${css} transition duration-300 hover:-translate-y-2 hover:bg-white/20`}
        >

            <div className="text-5xl">
                {icon}
            </div>

            <h3 className="mt-5 text-xl font-bold text-white">
                {title}
            </h3>

            <p className="mt-2 text-slate-300">
                {dep}
            </p>

        </div>
    );
}

export default Card;
