export interface Event {
  time: string;
  currency: string;
  impact: "High" | "Medium" | "Low";
  event: string;
  actual: string;
  forecast: string;
  previous: string;
}

export const mockEvents: Event[] = [
  {
    time: "08:30",
    currency: "USD",
    impact: "High",
    event: "Non-Farm Payrolls",
    actual: "236K",
    forecast: "230K",
    previous: "311K",
  },
  {
    time: "12:30",
    currency: "CAD",
    impact: "High",
    event: "Employment Change",
    actual: "35.0K",
    forecast: "20.0K",
    previous: "21.8K",
  },
  {
    time: "09:45",
    currency: "EUR",
    impact: "Medium",
    event: "Retail Sales Up",
    actual: "1.1%",
    forecast: "0.8%",
    previous: "-1.9%",
  },
  {
    time: "10:00",
    currency: "EUR",
    impact: "Medium",
    event: "Non-Farm Payrolls",
    actual: "6.9%",
    forecast: "7.1%",
    previous: "8.5%",
  },
  {
    time: "14:00",
    currency: "GBP",
    impact: "Low",
    event: "CPI highs",
    actual: "3.2%",
    forecast: "3.3%",
    previous: "3.1%",
  },
  {
    time: "14:00",
    currency: "GBP",
    impact: "Low",
    event: "CPI highs",
    actual: "3.2%",
    forecast: "3.1%",
    previous: "3.3%",
  },
];
