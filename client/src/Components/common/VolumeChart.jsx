import "./VolumeChart.css";
import { formatVolume } from "../../utils/formatters";

const VolumeChart = ({ data }) => {
  if (!data || data.length === 0) return null;

  const maxVolume = Math.max(...data.map((d) => d.volume), 1);

  return (
    <div className="volume-chart">
      <div className="volume-chart__bars">
        {data.map((day) => (
          <div key={day.date} className="volume-chart__col">
            <span className="volume-chart__value" title={formatVolume(day.volume)}>
              {day.volume > 0 ? formatVolume(day.volume) : ""}
            </span>
            <div className="volume-chart__track">
              <div
                className="volume-chart__bar"
                style={{ height: `${(day.volume / maxVolume) * 100}%` }}
              />
            </div>
            <span className="volume-chart__label">{day.label}</span>
            {day.count > 0 && (
              <span className="volume-chart__count">{day.count}</span>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default VolumeChart;
