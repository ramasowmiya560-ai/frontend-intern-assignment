type StatsTileProps = {
  totalCourses: number;
};

export default function StatsTile({
  totalCourses,
}: StatsTileProps) {
  return (
    <article
      className="
        bg-gray-900
        border
        border-gray-700
        rounded-xl
        p-6
      "
    >
      <h3 className="text-gray-400">
        Active Courses
      </h3>

      <p className="text-4xl font-bold mt-2">
        {totalCourses}
      </p>
    </article>
  );
}