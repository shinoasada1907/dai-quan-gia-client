"use client";

import { useMemo, useState } from "react";

type Workout = {
  id: string;
  name: string;
  type: string;
  time: string;
  duration: string;
  tone: string;
  goal: string;
  instructions: string[];
  tips: string[];
  videoId?: string;
};

type ScheduleDay = {
  id: string;
  day: string;
  date: string;
  month: string;
  workouts: Workout[];
};

const emptyTone =
  "border-gray-200 bg-gray-50 text-gray-600 dark:border-gray-700 dark:bg-white/[0.03] dark:text-gray-300";

const weeklySchedule: ScheduleDay[] = [
  {
    id: "mon",
    day: "Thứ 2",
    date: "25",
    month: "Tháng 5",
    workouts: [
      {
        id: "upper-body",
        name: "Upper body",
        type: "Kháng lực",
        time: "06:30",
        duration: "55 phút",
        goal: "Tăng sức mạnh phần thân trên, tập trung vào ngực, vai và tay sau.",
        tone:
          "border-blue-200 bg-blue-50 text-blue-700 dark:border-blue-500/30 dark:bg-blue-500/10 dark:text-blue-300",
        instructions: [
          "Khởi động vai, cổ tay và ngực trong 8-10 phút.",
          "Thực hiện bench press, shoulder press, row và triceps extension theo 3-4 hiệp.",
          "Giữ nhịp nâng có kiểm soát, nghỉ 60-90 giây giữa các hiệp.",
          "Kết thúc bằng giãn cơ ngực, vai và lưng trên.",
        ],
        tips: [
          "Ưu tiên kỹ thuật trước khi tăng tạ.",
          "Dừng bài nếu đau nhói ở vai hoặc cổ tay.",
        ],
        videoId: "IODxDxX7oi4",
      },
      {
        id: "core-finisher",
        name: "Core finisher",
        type: "Core",
        time: "07:30",
        duration: "12 phút",
        goal: "Kích hoạt cơ bụng và ổn định thân người sau buổi tạ.",
        tone:
          "border-indigo-200 bg-indigo-50 text-indigo-700 dark:border-indigo-500/30 dark:bg-indigo-500/10 dark:text-indigo-300",
        instructions: [
          "Thực hiện plank 3 hiệp, mỗi hiệp 30-45 giây.",
          "Tiếp tục với dead bug và side plank mỗi bên.",
          "Giữ lưng trung lập, không võng lưng khi mỏi.",
        ],
        tips: [
          "Chất lượng giữ form quan trọng hơn thời gian.",
          "Nghỉ ngắn 20-30 giây giữa các bài.",
        ],
        videoId: "pSHjTRCQxIw",
      },
    ],
  },
  {
    id: "tue",
    day: "Thứ 3",
    date: "26",
    month: "Tháng 5",
    workouts: [
      {
        id: "light-cardio",
        name: "Cardio nhẹ",
        type: "Cardio",
        time: "18:00",
        duration: "30 phút",
        goal: "Duy trì nhịp tim ổn định và tăng sức bền nền.",
        tone:
          "border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-500/30 dark:bg-emerald-500/10 dark:text-emerald-300",
        instructions: [
          "Khởi động 5 phút bằng đi bộ nhanh hoặc đạp xe nhẹ.",
          "Giữ cường độ vừa, vẫn có thể nói chuyện ngắn khi tập.",
          "Duy trì 20 phút ở vùng nhịp tim thoải mái.",
          "Hạ nhịp 5 phút và giãn cơ chân.",
        ],
        tips: [
          "Không cần tập quá nặng vào ngày cardio nhẹ.",
          "Uống nước trước và sau buổi tập.",
        ],
        videoId: "ml6cT4AZdqI",
      },
      {
        id: "zone-2-walk",
        name: "Đi bộ Zone 2",
        type: "Đi bộ / Chạy bộ",
        time: "20:30",
        duration: "25 phút",
        goal: "Tăng vận động nhẹ cuối ngày mà không gây mệt quá mức.",
        tone:
          "border-orange-200 bg-orange-50 text-orange-700 dark:border-orange-500/30 dark:bg-orange-500/10 dark:text-orange-300",
        instructions: [
          "Đi bộ với nhịp đều, thân người thẳng.",
          "Giữ hơi thở ổn định, không cần tăng tốc.",
          "Kết thúc bằng giãn bắp chân và đùi sau.",
        ],
        tips: [
          "Phù hợp sau ngày làm việc ngồi nhiều.",
          "Có thể nghe podcast hoặc nhạc nhẹ để dễ duy trì.",
        ],
      },
    ],
  },
  {
    id: "wed",
    day: "Thứ 4",
    date: "27",
    month: "Tháng 5",
    workouts: [
      {
        id: "recovery",
        name: "Nghỉ phục hồi",
        type: "Recovery",
        time: "-",
        duration: "-",
        goal: "Giảm căng cơ và giúp cơ thể hồi phục trước buổi tập tiếp theo.",
        tone: emptyTone,
        instructions: [
          "Đi bộ nhẹ 10-15 phút nếu cơ thể thấy thoải mái.",
          "Tập thở sâu và giãn cơ toàn thân.",
          "Ngủ đủ và ưu tiên bữa ăn giàu protein.",
        ],
        tips: [
          "Ngày nghỉ cũng là một phần của tiến bộ.",
          "Tránh thêm bài nặng nếu cơ thể đang mỏi.",
        ],
      },
      {
        id: "breathing-stretch",
        name: "Thở và giãn cơ",
        type: "Recovery",
        time: "21:00",
        duration: "15 phút",
        goal: "Thư giãn hệ thần kinh và giảm căng cơ trước khi ngủ.",
        tone: emptyTone,
        instructions: [
          "Thở hộp 4-4-4-4 trong 3-5 phút.",
          "Giãn cổ, vai, hông và đùi sau.",
          "Giữ mỗi tư thế ở mức căng dễ chịu.",
        ],
        tips: [
          "Không kéo giãn đến mức đau.",
          "Tập trong không gian yên tĩnh sẽ dễ thả lỏng hơn.",
        ],
        videoId: "g_tea8ZNk5A",
      },
    ],
  },
  {
    id: "thu",
    day: "Thứ 5",
    date: "28",
    month: "Tháng 5",
    workouts: [
      {
        id: "lower-body",
        name: "Lower body",
        type: "Kháng lực",
        time: "06:30",
        duration: "60 phút",
        goal: "Tăng sức mạnh chân, mông và core.",
        tone:
          "border-blue-200 bg-blue-50 text-blue-700 dark:border-blue-500/30 dark:bg-blue-500/10 dark:text-blue-300",
        instructions: [
          "Khởi động hông, gối, cổ chân trong 10 phút.",
          "Tập squat, Romanian deadlift, lunge và calf raise.",
          "Giữ lưng trung lập, đầu gối đi theo hướng mũi chân.",
          "Giãn cơ đùi trước, đùi sau và mông sau buổi tập.",
        ],
        tips: [
          "Không khóa gối khi đứng lên.",
          "Giảm tải nếu form bắt đầu mất ổn định.",
        ],
        videoId: "aclHkVaku9U",
      },
      {
        id: "glute-activation",
        name: "Glute activation",
        type: "Kháng lực",
        time: "06:10",
        duration: "12 phút",
        goal: "Kích hoạt mông và hông trước buổi tập chân.",
        tone:
          "border-blue-200 bg-blue-50 text-blue-700 dark:border-blue-500/30 dark:bg-blue-500/10 dark:text-blue-300",
        instructions: [
          "Thực hiện glute bridge 2 hiệp 15 lần.",
          "Thêm clamshell và lateral band walk nếu có dây kháng lực.",
          "Giữ chuyển động chậm, cảm nhận mông làm việc.",
        ],
        tips: [
          "Đây là phần chuẩn bị, không cần tập tới kiệt sức.",
          "Nếu đau lưng dưới, giảm biên độ và kiểm tra form.",
        ],
      },
    ],
  },
  {
    id: "fri",
    day: "Thứ 6",
    date: "29",
    month: "Tháng 5",
    workouts: [
      {
        id: "easy-run",
        name: "Easy run",
        type: "Đi bộ / Chạy bộ",
        time: "18:00",
        duration: "45 phút",
        goal: "Xây nền sức bền, giữ nhịp chạy dễ chịu.",
        tone:
          "border-orange-200 bg-orange-50 text-orange-700 dark:border-orange-500/30 dark:bg-orange-500/10 dark:text-orange-300",
        instructions: [
          "Đi bộ nhanh 5 phút để khởi động.",
          "Chạy ở pace dễ, không cố bứt tốc.",
          "Giữ vai thả lỏng, sải chân ngắn và đều.",
          "Đi bộ hạ nhịp 5 phút sau khi chạy.",
        ],
        tips: [
          "Nếu hụt hơi, chuyển sang đi bộ 1-2 phút rồi chạy tiếp.",
          "Theo dõi cảm giác chân hơn là chỉ nhìn pace.",
        ],
        videoId: "brFHyOtTwH4",
      },
      {
        id: "run-drills",
        name: "Run drills",
        type: "Đi bộ / Chạy bộ",
        time: "17:45",
        duration: "10 phút",
        goal: "Làm nóng kỹ thuật chạy trước easy run.",
        tone:
          "border-orange-200 bg-orange-50 text-orange-700 dark:border-orange-500/30 dark:bg-orange-500/10 dark:text-orange-300",
        instructions: [
          "Thực hiện high knees, butt kicks và skipping nhẹ.",
          "Mỗi động tác 2 lượt, mỗi lượt 20-30 giây.",
          "Giữ thân người thẳng và tiếp đất nhẹ.",
        ],
        tips: [
          "Không cần chạy nhanh trong phần drills.",
          "Tập trung vào nhịp chân và tư thế.",
        ],
      },
    ],
  },
  {
    id: "sat",
    day: "Thứ 7",
    date: "30",
    month: "Tháng 5",
    workouts: [
      {
        id: "park-cycling",
        name: "Đạp xe công viên",
        type: "Đạp xe",
        time: "07:00",
        duration: "50 phút",
        goal: "Tăng sức bền và vận động nhẹ ngoài trời.",
        tone:
          "border-violet-200 bg-violet-50 text-violet-700 dark:border-violet-500/30 dark:bg-violet-500/10 dark:text-violet-300",
        instructions: [
          "Kiểm tra phanh, lốp và yên xe trước khi đi.",
          "Đạp nhẹ 10 phút đầu để làm nóng.",
          "Giữ cadence đều, tránh tăng tốc đột ngột ở đoạn đông người.",
          "Hạ nhịp 5 phút trước khi kết thúc.",
        ],
        tips: [
          "Đội mũ bảo hiểm nếu chạy ngoài đường.",
          "Mang nước nếu buổi đạp trên 40 phút.",
        ],
      },
      {
        id: "cycling-interval",
        name: "Cycling interval",
        type: "Đạp xe",
        time: "07:55",
        duration: "15 phút",
        goal: "Tăng nhịp tim bằng các đoạn đạp nhanh ngắn.",
        tone:
          "border-violet-200 bg-violet-50 text-violet-700 dark:border-violet-500/30 dark:bg-violet-500/10 dark:text-violet-300",
        instructions: [
          "Đạp nhanh 45 giây, sau đó đạp nhẹ 75 giây.",
          "Lặp lại 6 vòng, giữ kỹ thuật ổn định.",
          "Hạ nhịp bằng 5 phút đạp chậm.",
        ],
        tips: [
          "Chỉ tập interval ở đoạn đường an toàn.",
          "Không cúi người quá thấp nếu chưa quen.",
        ],
      },
    ],
  },
  {
    id: "sun",
    day: "Chủ nhật",
    date: "31",
    month: "Tháng 5",
    workouts: [
      {
        id: "mobility",
        name: "Mobility",
        type: "Recovery",
        time: "08:00",
        duration: "25 phút",
        goal: "Cải thiện biên độ vận động và giảm căng cứng.",
        tone: emptyTone,
        instructions: [
          "Bắt đầu với xoay khớp cổ, vai, hông và cổ chân.",
          "Thực hiện cat-cow, hip opener, hamstring stretch và child pose.",
          "Giữ mỗi tư thế 30-45 giây, thở chậm.",
        ],
        tips: [
          "Không ép biên độ quá mức.",
          "Tập chậm để cảm nhận vùng cơ đang căng.",
        ],
        videoId: "g_tea8ZNk5A",
      },
      {
        id: "light-walk",
        name: "Đi bộ thư giãn",
        type: "Đi bộ / Chạy bộ",
        time: "17:00",
        duration: "30 phút",
        goal: "Tăng số bước nhẹ nhàng, chuẩn bị cho tuần tập mới.",
        tone:
          "border-orange-200 bg-orange-50 text-orange-700 dark:border-orange-500/30 dark:bg-orange-500/10 dark:text-orange-300",
        instructions: [
          "Đi bộ ở nhịp thoải mái trong 25-30 phút.",
          "Giữ vai thả lỏng và hít thở đều.",
          "Kết thúc bằng vài động tác giãn bắp chân.",
        ],
        tips: [
          "Có thể đi ngoài trời để đổi không khí.",
          "Không cần theo pace, chỉ cần duy trì nhịp đều.",
        ],
      },
    ],
  },
];

export default function FitnessScheduleBoard() {
  const [selectedDayId, setSelectedDayId] = useState("mon");
  const selectedDay = useMemo(
    () => weeklySchedule.find((day) => day.id === selectedDayId) ?? weeklySchedule[0],
    [selectedDayId]
  );
  const [selectedWorkoutId, setSelectedWorkoutId] = useState(
    selectedDay.workouts[0]?.id ?? ""
  );

  const selectedWorkout =
    selectedDay.workouts.find((workout) => workout.id === selectedWorkoutId) ??
    selectedDay.workouts[0];

  const selectDay = (day: ScheduleDay) => {
    setSelectedDayId(day.id);
    setSelectedWorkoutId(day.workouts[0]?.id ?? "");
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-800 dark:text-white">
            Lịch tập
          </h2>
          <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">
            Chọn ngày để xem lịch tập, hướng dẫn thực hiện và video minh họa
          </p>
        </div>
        <button className="inline-flex items-center justify-center rounded-lg bg-brand-500 px-4 py-2.5 text-sm font-medium text-white hover:bg-brand-600">
          Thêm buổi tập
        </button>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <div className="rounded-lg border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/[0.03]">
          <p className="text-sm text-gray-500 dark:text-gray-400">
            Buổi tập tuần này
          </p>
          <p className="mt-2 text-2xl font-semibold text-gray-800 dark:text-white">
            13
          </p>
        </div>
        <div className="rounded-lg border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/[0.03]">
          <p className="text-sm text-gray-500 dark:text-gray-400">
            Tổng thời lượng
          </p>
          <p className="mt-2 text-2xl font-semibold text-gray-800 dark:text-white">
            384 phút
          </p>
        </div>
        <div className="rounded-lg border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/[0.03]">
          <p className="text-sm text-gray-500 dark:text-gray-400">
            Ngày đang chọn
          </p>
          <p className="mt-2 text-2xl font-semibold text-gray-800 dark:text-white">
            {selectedDay.day}
          </p>
        </div>
      </div>

      <div className="rounded-lg border border-gray-200 bg-white dark:border-gray-800 dark:bg-white/[0.03]">
        <div className="flex flex-col gap-1 border-b border-gray-200 px-5 py-4 dark:border-gray-800 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h3 className="text-base font-semibold text-gray-800 dark:text-white">
              Kế hoạch trong tuần
            </h3>
            <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
              25/05/2026 - 31/05/2026
            </p>
          </div>
        </div>
        <div className="overflow-x-auto">
          <div className="grid min-w-[980px] grid-cols-7 divide-x divide-gray-200 dark:divide-gray-800">
            {weeklySchedule.map((day) => {
              const isSelected = day.id === selectedDay.id;

              return (
                <button
                  key={day.id}
                  type="button"
                  onClick={() => selectDay(day)}
                  className={`min-h-[360px] p-4 text-left transition ${
                    isSelected
                      ? "bg-brand-50/70 dark:bg-brand-500/10"
                      : "hover:bg-gray-50 dark:hover:bg-white/[0.03]"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-semibold text-gray-800 dark:text-white">
                        {day.day}
                      </p>
                      <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
                        {day.month}
                      </p>
                    </div>
                    <span
                      className={`flex size-9 items-center justify-center rounded-full text-sm font-semibold ${
                        isSelected
                          ? "bg-brand-500 text-white"
                          : "bg-gray-100 text-gray-700 dark:bg-white/[0.06] dark:text-gray-300"
                      }`}
                    >
                      {day.date}
                    </span>
                  </div>

                  <div className="mt-5 space-y-2">
                    {day.workouts.map((workout) => (
                      <div
                        key={workout.id}
                        className={`rounded-lg border p-3 ${workout.tone}`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-xs font-semibold">
                            {workout.time}
                          </span>
                          <span className="rounded-full bg-white/70 px-2 py-0.5 text-[11px] font-medium text-gray-700 dark:bg-white/10 dark:text-gray-200">
                            {workout.duration}
                          </span>
                        </div>
                        <p className="mt-2 text-sm font-semibold">
                          {workout.name}
                        </p>
                        <p className="mt-1 text-xs opacity-80">{workout.type}</p>
                      </div>
                    ))}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <div className="grid gap-6 xl:grid-cols-[0.85fr_1.15fr]">
        <div className="rounded-lg border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/[0.03]">
          <h3 className="text-base font-semibold text-gray-800 dark:text-white">
            Buổi tập ngày {selectedDay.day}
          </h3>
          <div className="mt-4 grid gap-3">
            {selectedDay.workouts.map((workout) => (
              <button
                key={workout.id}
                type="button"
                onClick={() => setSelectedWorkoutId(workout.id)}
                className={`rounded-lg border p-4 text-left transition ${
                  selectedWorkout?.id === workout.id
                    ? "border-brand-300 bg-brand-50 dark:border-brand-500/40 dark:bg-brand-500/10"
                    : "border-gray-200 hover:border-brand-200 hover:bg-gray-50 dark:border-gray-800 dark:hover:border-brand-500/40 dark:hover:bg-white/[0.03]"
                }`}
              >
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="font-medium text-gray-800 dark:text-white">
                      {workout.name}
                    </p>
                    <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                      {workout.type}
                    </p>
                  </div>
                  <span className="text-sm font-medium text-gray-500 dark:text-gray-400">
                    {workout.time}
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>

        {selectedWorkout && (
          <div className="rounded-lg border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/[0.03]">
            <div className="flex flex-col gap-1 sm:flex-row sm:items-start sm:justify-between">
              <div>
                <h3 className="text-lg font-semibold text-gray-800 dark:text-white">
                  {selectedWorkout.name}
                </h3>
                <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                  {selectedWorkout.type} · {selectedWorkout.duration}
                </p>
              </div>
              <span className="rounded-full bg-gray-100 px-3 py-1 text-sm font-medium text-gray-700 dark:bg-white/[0.06] dark:text-gray-300">
                {selectedWorkout.time}
              </span>
            </div>

            <p className="mt-5 text-sm text-gray-600 dark:text-gray-300">
              {selectedWorkout.goal}
            </p>

            <div className="mt-5 grid gap-5 lg:grid-cols-2">
              <div>
                <h4 className="font-medium text-gray-800 dark:text-white">
                  Cách thực hiện
                </h4>
                <ol className="mt-3 space-y-2 text-sm text-gray-600 dark:text-gray-300">
                  {selectedWorkout.instructions.map((instruction, index) => (
                    <li key={instruction} className="flex gap-2">
                      <span className="font-semibold text-brand-500">
                        {index + 1}.
                      </span>
                      <span>{instruction}</span>
                    </li>
                  ))}
                </ol>
              </div>

              <div>
                <h4 className="font-medium text-gray-800 dark:text-white">
                  Lưu ý
                </h4>
                <ul className="mt-3 space-y-2 text-sm text-gray-600 dark:text-gray-300">
                  {selectedWorkout.tips.map((tip) => (
                    <li key={tip} className="rounded-lg bg-gray-50 px-3 py-2 dark:bg-white/[0.03]">
                      {tip}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {selectedWorkout.videoId ? (
              <div className="mt-6">
                <h4 className="mb-3 font-medium text-gray-800 dark:text-white">
                  Video hướng dẫn
                </h4>
                <div className="aspect-video overflow-hidden rounded-lg border border-gray-200 dark:border-gray-800">
                  <iframe
                    className="h-full w-full"
                    src={`https://www.youtube.com/embed/${selectedWorkout.videoId}`}
                    title={`Video hướng dẫn ${selectedWorkout.name}`}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                </div>
              </div>
            ) : (
              <div className="mt-6 rounded-lg border border-gray-200 bg-gray-50 px-4 py-3 text-sm text-gray-600 dark:border-gray-800 dark:bg-white/[0.03] dark:text-gray-300">
                Chưa có video hướng dẫn cho bài tập này.
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
