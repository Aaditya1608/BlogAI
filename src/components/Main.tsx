import './crazy.css';
import { motion } from "motion/react"
function Main(){
    return(
        <main>
            <div className="text-7xl flex justify-center mt-30 font-bold">From Idea to Article in One Click.</div>
            <div className="text-xl flex justify-center mt-10 text-gray-500">Simply input a keyword and watch our proprietary AI create a well-researched, ready-to-publish article that Google will love.</div>
            <div className="text-xl flex justify-center mt-10 font-bold text-white"><motion.button className=" bg-blue-700 rounded-2xl px-3 py-3"  whileHover={{ scale: 1.1 }}
  whileTap={{ scale: 0.95 }}>Get Started</motion.button></div>
            <motion.div>
                
            </motion.div>
        </main>
    );
}
export default Main;