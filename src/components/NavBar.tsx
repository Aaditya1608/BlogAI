import './crazy.css';
function NavBar(){
    return(
        <nav className="bg-blue-700 h-20 w-full text-white drop-shadow-xl/20">
            <div className="flex">
                <div className="text-3xl py-5 px-6 font-extrabold">BlogAI</div>
                <div className="text-lg flex flex-row font-bold py-6 ml-180 justify-baseline">
                    <div className="px-5">Home</div>
                    <div className="px-5">DashBoard</div>
                    <div className="px-5"><a href="/login"><button className=" px-2 rounded-full text-white hover:underline"><div className="-py-1.5 text-lg">Login</div></button></a></div>
                    <div className="px-5"><a href="/signup"><button className="px-2 rounded-full text-white hover:underline"><div className="-py-1.5 text-lg">Sign Up</div></button></a></div>
                </div>
            </div>
        </nav>
    );
}
export default NavBar;