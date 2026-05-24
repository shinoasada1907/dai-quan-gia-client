type Workout = {
  name: string;
  duration: string;
  intensity: string;
  focus: string;
};

type FitnessCategoryPageProps = {
  title: string;
  description: string;
  actionLabel: string;
  stats: { label: string; value: string }[];
  workouts: Workout[];
};

export default function FitnessCategoryPage({
  title,
  description,
  actionLabel,
  stats,
  workouts,
}: FitnessCategoryPageProps) {
  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-800 dark:text-white">
            {title}
          </h2>
          <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">
            {description}
          </p>
        </div>
        <button className="inline-flex items-center justify-center rounded-lg bg-brand-500 px-4 py-2.5 text-sm font-medium text-white hover:bg-brand-600">
          {actionLabel}
        </button>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="rounded-lg border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/[0.03]"
          >
            <p className="text-sm text-gray-500 dark:text-gray-400">
              {stat.label}
            </p>
            <p className="mt-2 text-2xl font-semibold text-gray-800 dark:text-white">
              {stat.value}
            </p>
          </div>
        ))}
      </div>

      <div className="rounded-lg border border-gray-200 bg-white dark:border-gray-800 dark:bg-white/[0.03]">
        <div className="border-b border-gray-200 px-5 py-4 dark:border-gray-800">
          <h3 className="text-base font-semibold text-gray-800 dark:text-white">
            Bài tập gần đây
          </h3>
        </div>
        <div className="divide-y divide-gray-200 dark:divide-gray-800">
          {workouts.map((workout) => (
            <div
              key={workout.name}
              className="grid gap-4 px-5 py-4 md:grid-cols-[1.4fr_1fr_1fr_1fr]"
            >
              <div>
                <p className="font-medium text-gray-800 dark:text-white">
                  {workout.name}
                </p>
                <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                  {workout.focus}
                </p>
              </div>
              <div>
                <p className="text-xs text-gray-500 dark:text-gray-400">
                  Thời lượng
                </p>
                <p className="mt-1 text-sm font-medium text-gray-700 dark:text-gray-300">
                  {workout.duration}
                </p>
              </div>
              <div>
                <p className="text-xs text-gray-500 dark:text-gray-400">
                  Cường độ
                </p>
                <p className="mt-1 text-sm font-medium text-gray-700 dark:text-gray-300">
                  {workout.intensity}
                </p>
              </div>
              <div className="flex items-center md:justify-end">
                <button className="rounded-lg border border-gray-200 px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 dark:border-gray-800 dark:text-gray-300 dark:hover:bg-white/[0.03]">
                  Chi tiết
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
