const Dashboard = () => {
    return(
    <>
        <nav className="bg-blue-700 h-20 w-full text-white drop-shadow-xl/20">
            <div className="flex">
                <div className="text-3xl py-5 px-6 font-extrabold">BlogAI</div>
                <div className="text-lg flex flex-row font-bold py-6 ml-180 justify-baseline">
                    <div className="px-5"><a href="/">Home</a></div>
                    <div className="px-5">About</div>
                </div>
            </div>
        </nav>

        <div className="flex justify-center text-6xl font-bold mt-15">DASHBOARD</div>
    </>
    );
}

export default Dashboard;