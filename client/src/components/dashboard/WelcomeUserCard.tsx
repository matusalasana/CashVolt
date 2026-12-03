import { useEffect, useState } from "react";
import { Calendar } from "lucide-react";
import RectangularLoadingSkeleton from "../RectangularLoadingSkeleton";
import { formatDate } from "../../utils/format";

type Props = {
  name: string;
  monthName: string;
  year: number;
  isLoading: boolean;
};

const WelcomeUserCard = ({ name, monthName, year, isLoading }: Props) => {
  const currentHour = new Date().getHours();
  const date = new Date();
  const dayName = formatDate(date, { weekday: "long" });

  const getGreeting = () => {
    if (currentHour < 12) return "Good morning";
    if (currentHour < 18) return "Good afternoon";
    return "Good evening";
  };

  const fullText = `${getGreeting()}, ${name}`;

  const [text, setText] = useState("");
  const [index, setIndex] = useState(0);

  // Typewriter effect
  useEffect(() => {
    if (index < fullText.length) {
      const timeout = setTimeout(() => {
        setText((prev) => prev + fullText[index]);
        setIndex((prev) => prev + 1);
      }, 60);

      return () => clearTimeout(timeout);
    }
  }, [index, fullText]);
  
  if (isLoading){
    return (
      <RectangularLoadingSkeleton 
        amount={5} 
        height="h-40"
      />
    );
  }
  

  return (
    <header className="dashboard-welcome">
      <div>
        <h1 className="dashboard-welcome-title">
            {text}
          <span className="dashboard-welcome-cursor" aria-hidden="true">|</span>
        </h1>
        <p className="dashboard-welcome-copy">
          Stay consistent and keep tracking your finances.
        </p>
      </div>
      <div className="dashboard-welcome-meta">
        <Calendar size={16} aria-hidden="true" />
        <span>{dayName}, {monthName} {year}</span>
      </div>
    </header>
  );
};

export default WelcomeUserCard;