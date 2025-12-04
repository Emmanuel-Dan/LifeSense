const mockData = {
  kpis: {
    inpatients: 128,
    icu_occupancy: 82,
    alos: 4.3,
    readmission_rate: 12
  },

  trends: {
    admissions: [
      { day: "Day 1", value: 42 },
      { day: "Day 2", value: 35 },
      { day: "Day 3", value: 29 },
      { day: "Day 4", value: 48 },
      { day: "Day 5", value: 51 },
      { day: "Day 6", value: 39 },
      { day: "Day 7", value: 44 }
    ]
  },

  patients: [
    { name: "John Doe", age: 54, condition: "Hypertension" },
    { name: "Jane Smith", age: 61, condition: "Stroke" },
    { name: "Michael Lee", age: 47, condition: "Diabetes" },
    { name: "Sarah Johnson", age: 33, condition: "Asthma" }
  ]
};

export default mockData;
