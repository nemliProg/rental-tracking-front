import { Line } from "react-chartjs-2";
import type { MonthlyStat } from "../../../dashboardQueries";
import { formatChartData } from "../helper";

interface LineShartProps {
  title: string;
  label: string;
  res: {
    data: MonthlyStat[] | undefined;
    isLoading: boolean;
    error: Error | null;
  };
}

const LineChart = ({ title, label, res }: LineShartProps) => {
  const { labels, values } = formatChartData(res.data!);

  const rentalsData = {
    labels: labels,
    datasets: [
      {
        label: label,
        data: values,
        borderColor: "#3e95cd", // New line color (blue)
        backgroundColor: "#3e95cd80", // Semi-transparent fill (blue with 50% opacity)
        tension: 0.1,
      },
    ],
  };

  const maxValue: number = Math.max(...values);

  // Function to calculate nice step sizes
  // const calculateStepSize = (max: number) => {
  //   const power = Math.floor(Math.log10(max));
  //   const magnitude = Math.pow(10, power);

  //   // Possible step sizes (1, 2, 5) multiplied by magnitude
  //   const possibleSteps = [1, 2, 5].map((x) => x * magnitude);

  //   // Find the first step that would give us 5-10 ticks
  //   for (const step of possibleSteps) {
  //     const numTicks = Math.ceil(max / step);
  //     if (numTicks >= 5 && numTicks <= 10) {
  //       return step;
  //     }
  //   }

  //   // Default to the largest possible step if none found
  //   return possibleSteps[possibleSteps.length - 1];
  // };

  const calculateStepSize = (max: number) => {
    if (max <= 10) return 2;
    if (max <= 50) return 5;
    if (max <= 200) return 25;
    if (max <= 500) return 50;
    if (max <= 1000) return 100;
    return Math.ceil(max / 10 / 100) * 100;
  };

  const stepSize = calculateStepSize(maxValue);
  const yAxisMax = Math.ceil(maxValue / stepSize) * stepSize;

  const options = {
    responsive: true,
    plugins: {
      legend: {
        position: "top" as const,
      },
      title: {
        display: true,
        text: title,
      },
    },
    scales: {
      y: {
        min: 0,
        beginAtZero: true,
        max: yAxisMax, // Use the calculated max value
        ticks: {
          precision: 0,
          stepSize: Math.ceil(yAxisMax / 5), // Calculate reasonable step size
        },
      },
    },
  };

  return (
    <div className="h-fit rounded-md shadow-sm">
      <Line data={rentalsData} options={options} />
    </div>
  );
};

export default LineChart;
