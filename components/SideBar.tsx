// type SideBarProps= {
//     title: string;
// };
export default function SideBar() {
    return (
        <aside className ="border p-6 bg-gray-900 rounded-xl h-full">
        

        <h2 className="text-xl font-bold mb-6">
            Dashboard
        </h2>


        <ul className="space-y-3">

            <li className="cursor-pointer hover:text-blue-400">Courses</li>
            <li className="cursor-pointer hover:text-blue-400">Activity</li>
            <li className="cursor-pointer hover:text-blue-400">Settings</li>

        </ul>   
        </aside>
    );
}