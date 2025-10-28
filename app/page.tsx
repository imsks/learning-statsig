"use client";

import { useGateValue } from "@statsig/react-bindings";
import { useDynamicConfig } from "@statsig/react-bindings";

export default function Home() {
  const gate = useGateValue("test");
  const config = useDynamicConfig("test_dynamic");
  console.log(config.value);

  return (
    <div>
      <div>Gate Value: {gate ? "PASSED" : "FAILED"}</div>
      <div>Config Value: {config.value.a as string}</div>
    </div>
  );
}
