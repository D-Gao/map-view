'use client';
import { useState } from 'react';

interface DynamicInputProps {
  initialValue?: string;
  min?: number;
  max?: number;
}

export default function SimpleDynamicInput({
  initialValue = '1',
  min = 1,
  max = 20,
}: DynamicInputProps) {
  const [val, setVal] = useState(initialValue);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = e.target.value;

    // 1. Allow empty string (so user can backspace to clear)
    if (newValue === '') {
      setVal('');
      return;
    }

    // 2. Clamp Maximum instantly
    const num = parseInt(newValue);
    if (!isNaN(num) && num > max) {
      setVal(String(max)); // Force it to max if they type too high
    } else {
      setVal(newValue);
    }
  };

  const handleBlur = () => {
    // 3. Clamp Minimum / Empty on Blur (when user clicks away)
    const num = parseInt(val);
    if (val === '' || isNaN(num) || num < min) {
      setVal(String(min));
    }
  };

  return (
    <input
      name="dynamic"
      className="border rounded-md bg-white text-primary font-bold p-0 h-auto min-w-5 text-center [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
      style={{ width: `${Math.max(val.length, 1) + 2}ch` }}
      type="number"
      // HTML limits
      min={min}
      max={max}
      value={val}
      onChange={handleChange}
      onBlur={handleBlur} // <--- Important: Validation happens here
    />
  );
}
