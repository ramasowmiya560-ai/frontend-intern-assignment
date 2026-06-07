type CourseCardProps = {
    title: string;
    progress:number;
};




export default function CourseCard({title, progress}:CourseCardProps)  {
    return (
        <article className ="border border-gray-700 p-5 rounded-xl bg-gray-900">
            <h3 className="font-bold text-lg">{title}</h3>

            <p className="mt-2 text-sm text-gray-400">progress: {progress}%

            </p>

            <div className="w-full bg-gray-700 rounded-full h-2 mt-3">
                <div 
                    className="bg-green-500 h-2 rounded-full" 
                    style={{ width: `${progress}%` }}
                ></div>
            </div>
        </article>


    );
}


