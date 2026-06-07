type SideBarProps= {
    title: string;
};
export default function SideBar({title}:SideBarProps) {
    return (
        <aside className ="border p-4 bg-gray-900 rounded-xl">
        

        <h2 className="font-bold mb-4">
            Dashboard
        </h2>


        <ul className="space-y-3">

            <li>Courses</li>
            <li>Activity</li>
            <li>Settings</li>

        </ul>   
        </aside>
    );
}