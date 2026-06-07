import CourseCard from "../components/CourseCard";
import HeroTile from "../components/HeroTile";

import ActivityTile from "../components/ActivityTile";

import SideBar from "../components/SideBar";  


export default function Home() {
  return (
    
    <main className="min-h-screen p-6 bg-black text-white">

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">

        {/* SideBar */}
        <div className="hidden lg:block h-full">
          <SideBar />
        </div>

        <section className="lg:col-span-3 border p-4 h-full">

          
        
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

          {/* Hero Tile */}
          <div className="col-span-2">  
            <HeroTile />
          </div>
            

            {/* CourseCard */}
            <CourseCard  title ="React Course"  progress={70}/>
            <CourseCard title="Next.js Course" progress={70}/>
            <CourseCard progress={70} title="TypeScript Course"/>
            <CourseCard progress={70} title="Tailwind CSS Course"/>


            {/* Activity Tile */}

            <div className="col-span-2">
              <ActivityTile />

          </div>

        </div>
        </section>
      
</div>
      </main>

      
      );
}

