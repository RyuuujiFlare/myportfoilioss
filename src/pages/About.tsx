
import SkillCard from "../components/SkillCard";
import { FaChartPie } from "react-icons/fa";

interface ChartSegment {
  color: string;
  percentage: number;
  label: string;
}

const chartSegments: ChartSegment[] = [
  { color: "#3B82F6", percentage: 20, label: "Programming" },
  { color: "#F59E0B", percentage: 15, label: "Logical Thinking" },
  { color: "#10B981", percentage: 15, label: "Problem-solving" },
  { color: "#F97316", percentage: 10, label: "Adaptability" },
  { color: "#6B7280", percentage: 8, label: "Kinesthetics" },
  { color: "#DC2626", percentage: 8, label: "Emotional Intelligence" },
  { color: "#E11D48", percentage: 7, label: "Day Trader" },
  { color: "#EAB308", percentage: 7, label: "Marketing" },
  { color: "#6B7280", percentage: 5, label: "Gaming Sense" },
  { color: "#2563EB", percentage: 5, label: "Flexibility" },
];

const skillsData = [
  {
    title: "Programming",
    description:
      "I started learning programming with basic OOP principles and gradually built projects that helped me understand how logic, structure, and creativity work together. I enjoy writing clean, efficient, and readable code that solves real problems.",
    iconType: "programming",
  },
  {
    title: "Logical Thinking",
    description:
      "I love breaking down problems into smaller steps and figuring out the most practical path to a solution. Logical thinking helps me debug faster, design smarter systems, and stay consistent when tackling complex issues.",
    iconType: "logical",
  },
  {
    title: "Problem-solving",
    description:
      "Whenever I face an issue whether in code or real life—I like analyzing the root cause instead of guessing. I try different approaches, experiment, and improve my process until I find the most efficient fix.",
    iconType: "problem",
  },
  {
    title: "Adaptability",
    description:
      "I’ve learned to adjust quickly when plans change or unexpected problems come up. Whether it's new tools, project deadlines, or teamwork changes, I stay flexible and figure out how to keep moving forward.",
    iconType: "adaptability",
  },
  {
    title: "Kinesthetics",
    description:
      "I’m good at using my body effectively—I like learning through hands-on experiences. This helps me in physical activities, and even in work or gaming, where reaction and control matter.",
    iconType: "kinesthetics",
  },
  {
    title: "Emotional Intelligence",
    description:
      "I pay attention to how emotions affect my decisions and communication. Managing stress, staying calm under pressure, and reading others’ moods help me collaborate better and avoid unnecessary conflicts.",
    iconType: "emotional",
  },
  {
    title: "Day Trader",
    description:
      "I’ve explored short-term trading, learning to read charts, manage risk, and control my emotions while the market moves. It taught me patience, timing, and how to stay disciplined under pressure.",
    iconType: "daytrader",
  },
  {
    title: "Marketing",
    description:
      "I’m fascinated by how ideas reach people. I study how design, wording, and strategy affect reactions and how to make something genuinely appealing instead of just selling it.",
    iconType: "marketing",
  },
  {
    title: "Gaming Sense",
    description:
      "I’ve developed strong intuition and awareness from gaming  reading opponents, predicting moves, and adapting strategies. That mindset translates well into real-life decision-making and creative problem solving.",
    iconType: "gaming",
  },
  {
    title: "Flexibility",
    description:
      "I stay open-minded and ready to switch approaches when needed. Flexibility helps me handle changes in schedule, team direction, or even personal goals without losing momentum.",
    iconType: "flexibility",
  },
];


const generateConicGradient = (segments: ChartSegment[]) => {
  let gradientString = "conic-gradient(from -90deg, ";
  let cumulative = 0;

  segments.forEach((s, i) => {
    const start = cumulative;
    cumulative += s.percentage;
    gradientString += `${s.color} ${start}% ${cumulative}%${i < segments.length - 1 ? ", " : ""}`;
  });

  return gradientString + ")";
};

const pieChartStyle = {
  backgroundImage: generateConicGradient(chartSegments),
  border: "4px solid white",
  boxShadow: "0 0 30px rgba(255,255,255,0.1)",
};

export default function About() {
  return (
    <main
      className="flex flex-col items-center py-16 px-6 min-h-screen"
      style={{
        background: "radial-gradient(circle at center, rgba(20,20,20,1) 0%, rgba(5,5,5,1) 100%)",
        color: "white",
      }}
    >
      <h1 className="text-5xl font-extrabold mb-12 text-yellow-500 drop-shadow-lg">
        My Skills & Capabilities
      </h1>

      <section className="w-full max-w-7xl grid grid-cols-1 lg:grid-cols-[2fr_1fr] gap-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {skillsData.map((skill, index) => (
            <SkillCard key={index} {...skill} />
          ))}
        </div>

        <aside
          className="bg-gray-900/80 p-6 rounded-xl shadow-xl h-full flex flex-col items-center justify-center border-l-4"
          style={{ borderColor: "#f59e0b" }}
        >
          <h2 className="text-2xl font-bold mb-4 text-white flex items-center">
            <FaChartPie className="w-5 h-5 mr-2 text-yellow-500" />
            Skill Distribution
          </h2>

          <div
            className="w-full max-w-xs md:max-w-none aspect-square rounded-full flex items-center justify-center p-4 overflow-hidden"
            style={pieChartStyle}
          ></div>

          <p className="mt-6 text-gray-400 text-sm text-center">
            This chart visually represents the balance and distribution of my
            core competencies.
          </p>

          <div className="mt-4 grid grid-cols-2 gap-2 text-xs max-w-sm mx-auto">
            {chartSegments.map((segment) => (
              <div key={segment.label} className="flex items-center">
                <span
                  className="w-3 h-3 mr-2"
                  style={{
                    backgroundColor: segment.color,
                    border: "1px solid #444",
                  }}
                ></span>
                <span className="text-gray-300">{segment.label}</span>
              </div>
            ))}
          </div>
        </aside>
      </section>
    </main>
  );
}
