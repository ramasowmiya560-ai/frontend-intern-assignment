export default function ActivityTile() {

    return (
    <motion.article initial={{ opacity: 0 }}
animate={{ opacity: 1 }} className ="border p-6 rounded-lg">

        <h3 className=" font-bold text-lg">Weekly Activity</h3>


   <div className="flex gap-2 mt-4">

  <div className="w-4 h-10 bg-green-500 rounded"></div>

  <div className="w-4 h-16 bg-green-500 rounded"></div>

  <div className="w-4 h-8 bg-green-500 rounded"></div>

  <div className="w-4 h-20 bg-green-500 rounded"></div>

  <div className="w-4 h-12 bg-green-500 rounded"></div>

</div>

        </motion.article>
        );
}