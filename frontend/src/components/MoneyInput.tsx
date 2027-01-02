import { NumberInput, type NumberInputProps } from "@mantine/core";
import { useTranslation } from "react-i18next";

import { moneyBox, wholeAmount } from "../utils/format";

/**
 * A box for an amount of pay, which is always a whole number. It's written the language's way
 * ("85,000", "85.000", "85 000") and takes any of them, typed or pasted: a mark with three digits
 * after it is a thousands mark (wholeAmount), since reading it as a decimal would save 85.
 */
export function MoneyInput({ onChange, ...props }: NumberInputProps) {
  const { i18n } = useTranslation();
  return (
    <NumberInput
      min={0}
      {...moneyBox(i18n.language)}
      {...props}
      onChange={(v) => onChange?.(wholeAmount(v))}
    />
  );
}
