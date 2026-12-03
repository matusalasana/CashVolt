import { formatEtbAmount } from "../utils/format";

type Props = {
  amount: number;
  size?: "default" | "display";
  className?: string;
};

const EtbAmount = ({ amount, size = "default", className = "" }: Props) => (
  <span
    className={`cv-amount cv-amount--${size}${className ? ` ${className}` : ""}`}
  >
    <span className="cv-amount-currency">ETB</span>
    <strong>{formatEtbAmount(amount)}</strong>
  </span>
);

export default EtbAmount;
