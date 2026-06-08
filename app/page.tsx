import CourseCard from "../components/CourseCard";
import HeroTile from "../components/HeroTile";
import ActivityTile from "../components/ActivityTile";
import SideBar from "../components/SideBar";
import supabase from "../lib/supabase";
import StatsTile from "../components/StatsTile";
import BottomNav from "../components/BottomNav";

type Course = {
  id: string;
  title: string;
  progress: number;
  icon_name: string;
};

export default async function Home() {
  const { data: courses, error } = await supabase
    .from("Courses")
    .select("*");

  console.log("COURSES:", courses);
console.log("ERROR:", error);

if (error) {
  return (
    <main className="p-6 text-red-500">
      {error.message}
    </main>
  );
}

  const courseList = courses as Course[];

  return (
    <main className="min-h-screen p-6 bg-black text-white">

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">

        {/* Sidebar */}
        <div className="hidden lg:block h-full">
          <SideBar />
        </div>

        {/* Main Content */}
        <section className="lg:col-span-3 border p-4 h-full">

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

            {/* Hero Tile */}
            <div className="md:col-span-2">
              <HeroTile />
            </div>

            {/* Stats Tile */}

            <StatsTile
  totalCourses={courseList.length}
/>

            {/* Dynamic Course Cards */}
            {courseList?.map((course, index) => (
          <CourseCard
  key={course.id}
  title={course.title}
  progress={course.progress}
  iconName={course.icon_name}
  delay={index * 0.2}
/>

              
            ))}

            {/* Activity Tile */}
          <div className="md:col-span-2">
  <ActivityTile />
</div>

          </div>

        </section>

      </div>


      <BottomNav />

    </main>
  );
}