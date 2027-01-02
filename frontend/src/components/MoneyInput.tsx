import { NumberInput, type NumberInputProps } from "@mantine/core";
import { useState } from "react";
import { flushSync } from "react-dom";
import { useTranslation } from "react-i18next";

import { moneyBox, wholeAmount } from "../utils/format";

/**
 * A box for an amount of pay, which is always a whole number. It's written the language's way
 * ("85,000", "85.000", "85 000") and takes any of them, typed or pasted: a mark with three or more
 * digits after it is a thousands mark (wholeAmount), since reading it as a decimal would save 85.
 */
export function MoneyInput({
  value,
  onChange,
  ...props
}: Omit<NumberInputProps, "value" | "onChange"> & {
  value?: number | string;
  onChange?: (value: number | string) => void;
}) {
  const { i18n } = useTranslation();
  // What the box itself last read. It's given back before the corrected amount, so the box always
  // sees a change and redraws: pasting "85.000" over 85,000 corrects to the amount it already had,
  // and would otherwise stay on screen as a decimal for the next key to build on.
  const [read, setRead] = useState(value);
  const change = (next: number | string) => {
    const amount = wholeAmount(next);
    if (amount !== next) flushSync(() => setRead(next));
    setRead(amount);
    onChange?.(amount);
  };
  const shown = read !== undefined && wholeAmount(read) === value ? read : value;
  return <NumberInput min={0} {...moneyBox(i18n.language)} {...props} value={shown} onChange={change} />;
}
