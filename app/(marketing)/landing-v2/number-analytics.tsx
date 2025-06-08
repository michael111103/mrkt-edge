import { useInView } from "framer-motion";
import { useState, useRef, useEffect } from "react";

export const NumberAnalyticsV2 = () => {
  const [count1, setCount1] = useState(0);
  const [count2, setCount2] = useState(0);
  const [count3, setCount3] = useState(0);

  const ref = useRef(null);
  const inView = useInView(ref);

  useEffect(() => {
    let interval: NodeJS.Timeout;

    if (inView) {
      interval = setInterval(() => {
        setCount1((prev) => (prev < 95 ? prev + 1 : 95));
        setCount2((prev) => (prev < 250 ? prev + 2 : 250));
        setCount3((prev) => (prev < 1000 ? prev + 10 : 1000));
      }, 20);
    }

    return () => clearInterval(interval);
  }, [inView]);

  return (
    <div
      ref={ref}
      className="grid grid-cols-1 md:grid-cols-3 gap-8 py-12 max-w-6xl mx-auto -mt-72"
    >
      <div className="text-center">
        <h3 className="text-4xl font-bold bg-gradient-to-r from-violet-600 to-purple-600 bg-clip-text text-transparent">
          {count1}%
        </h3>
        <p className="text-muted-foreground mt-2">Accuracy Rate</p>
      </div>

      <div className="text-center">
        <h3 className="text-4xl font-bold bg-gradient-to-r from-violet-600 to-purple-600 bg-clip-text text-transparent">
          {count2}K+
        </h3>
        <p className="text-muted-foreground mt-2">Daily Users</p>
      </div>

      <div className="text-center">
        <h3 className="text-4xl font-bold bg-gradient-to-r from-violet-600 to-purple-600 bg-clip-text text-transparent">
          {count3}+
        </h3>
        <p className="text-muted-foreground mt-2">Market Insights</p>
      </div>
    </div>
  );
};
