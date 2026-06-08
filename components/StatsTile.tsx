type StatsTileProps = {
  totalCourses: number;
};

export default function StatsTile({
  totalCourses,
}: StatsTileProps) {
  return (
    <article className="bg-gray-900 p-6 rounded-xl border border-gray-700">
      <h3 className="text-lg font-bold">
        Total Courses
      </h3>

      <p className="text-4xl mt-4 font-bold text-blue-400">
        {totalCourses}
      </p>
    </article>
  );
}