export type MachineSpecs = {
  TM: number;
  SpindleSpeed: number;
  Efficiency: number;
  ProductionCost?: number;
  Price?: number;
};

export type YarnSpecs = {
  [count: string]: {
    [machine: string]: MachineSpecs;
  };
};

export const yarnSpecs: YarnSpecs = {
  "12": {
    "Normal": {
      "TM": 3.5,
      "SpindleSpeed": 14000,
      "Efficiency": 88,
    },
    "Compact": {
      "TM": 3.2,
      "SpindleSpeed": 14000,
      "Efficiency": 87,
    },
    "Siro": {
      "TM": 3.4,
      "SpindleSpeed": 14000,
      "Efficiency": 87,
    },
    "Slub": {
      "TM": 3.75,
      "SpindleSpeed": 12000,
      "Efficiency": 86,
    },
  },
  "15": {
    "Normal": {
      "TM": 3.4,
      "SpindleSpeed": 13000,
      "Efficiency": 89,
    },
    "Compact": {
      "TM": 3.0,
      "SpindleSpeed": 13000,
      "Efficiency": 88,
    },
    "Siro": {
      "TM": 3.3,
      "SpindleSpeed": 13000,
      "Efficiency": 88,
    },
    "Slub": {
      "TM": 3.7,
      "SpindleSpeed": 11000,
      "Efficiency": 85,
    },
  },
  "30": {
    "Normal": {
      "TM": 3.35,
      "SpindleSpeed": 19000,
      "Efficiency": 92,
    },
    "Compact": {
      "TM": 3.0,
      "SpindleSpeed": 19000,
      "Efficiency": 91,
    },
    "Siro": {
      "TM": 3.2,
      "SpindleSpeed": 19000,
      "Efficiency": 91,
    },
    "Slub": {
      "TM": 3.7,
      "SpindleSpeed": 18500,
      "Efficiency": 90,
    },
  },
  "32": {
    "Normal": {
      "TM": 3.35,
      "SpindleSpeed": 19000,
      "Efficiency": 92,
    },
    "Compact": {
      "TM": 3.0,
      "SpindleSpeed": 19000,
      "Efficiency": 91,
    },
    "Siro": {
      "TM": 3.2,
      "SpindleSpeed": 19000,
      "Efficiency": 91,
    },
    "Slub": {
      "TM": 3.7,
      "SpindleSpeed": 18500,
      "Efficiency": 90,
    },
  },
};

export const contributionOptions = [
  "1632 - 60000",
  "1440 - 50000"
];
