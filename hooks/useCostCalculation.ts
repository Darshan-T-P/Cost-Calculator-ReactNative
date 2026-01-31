import { useState, useCallback, useEffect } from 'react';
import { yarnSpecs, contributionOptions } from '../constants/yarnSpecs';

export const useCostCalculation = () => {
  const [selectedCount, setSelectedCount] = useState<string>('30');
  const [selectedMachine, setSelectedMachine] = useState<string>('Normal');
  const [selectedContribution, setSelectedContribution] = useState<string>(contributionOptions[0]);

  const [fiber, setFiber] = useState('');
  const [cleanedFiber, setCleanedFiber] = useState('');
  const [tm, setTm] = useState('');
  const [tpi, setTpi] = useState('');
  const [spindleSpeed, setSpindleSpeed] = useState('');
  const [efficiency, setEfficiency] = useState('');
  const [gps, setGps] = useState('');
  const [production, setProduction] = useState('');
  const [costOfProduction, setCostOfProduction] = useState('');

  // Auto-calculate Cleaned Fiber
  useEffect(() => {
    const fiberVal = parseFloat(fiber);
    if (!isNaN(fiberVal)) {
      setCleanedFiber((fiberVal * 1.05).toFixed(2));
    } else {
      setCleanedFiber('');
    }
  }, [fiber]);

  // Update Specs when count or machine changes
  useEffect(() => {
    const specs = yarnSpecs[selectedCount]?.[selectedMachine];
    if (specs) {
      setTm(specs.TM.toString());
      setSpindleSpeed(specs.SpindleSpeed.toString());
      setEfficiency(specs.Efficiency.toString());
      
      const countNum = parseFloat(selectedCount);
      if (!isNaN(countNum)) {
        const tpiVal = Math.sqrt(countNum) * specs.TM;
        setTpi(tpiVal.toFixed(2));
      }
    }
  }, [selectedCount, selectedMachine]);

  // Calculate GPS whenever performance metrics change
  useEffect(() => {
    const speed = parseFloat(spindleSpeed);
    const eff = parseFloat(efficiency);
    const tpiVal = parseFloat(tpi);
    const countNum = parseFloat(selectedCount);

    if (!isNaN(speed) && !isNaN(eff) && !isNaN(tpiVal) && !isNaN(countNum) && countNum !== 0) {
      const gpsValue = ((7.2 * speed) / (tpiVal * countNum)) * (eff / 100);
      setGps(gpsValue.toFixed(2));
    } else {
      setGps('');
    }
  }, [spindleSpeed, efficiency, tpi, selectedCount]);

  // Calculate Production and Cost
  useEffect(() => {
    const gpsVal = parseFloat(gps);
    if (!isNaN(gpsVal) && selectedContribution) {
      const parts = selectedContribution.split('-');
      if (parts.length === 2) {
        const machineCount = parseFloat(parts[0].trim());
        const contributionCost = parseFloat(parts[1].trim());

        if (!isNaN(machineCount) && !isNaN(contributionCost)) {
          const prod = (gpsVal * 3 * machineCount) / 1000;
          setProduction(prod.toFixed(2));

          if (prod !== 0) {
            const cost = contributionCost / prod;
            setCostOfProduction(cost.toFixed(2));
          } else {
            setCostOfProduction('');
          }
        }
      }
    } else {
      setProduction('');
      setCostOfProduction('');
    }
  }, [gps, selectedContribution]);

  // Handle manual TM update
  const handleTmChange = (val: string) => {
    setTm(val);
    const tmVal = parseFloat(val);
    const countNum = parseFloat(selectedCount);
    if (!isNaN(tmVal) && !isNaN(countNum)) {
      const tpiVal = Math.sqrt(countNum) * tmVal;
      setTpi(tpiVal.toFixed(2));
    }
  };

  return {
    states: {
      selectedCount,
      selectedMachine,
      selectedContribution,
      fiber,
      cleanedFiber,
      tm,
      tpi,
      spindleSpeed,
      efficiency,
      gps,
      production,
      costOfProduction,
    },
    actions: {
      setSelectedCount,
      setSelectedMachine,
      setSelectedContribution,
      setFiber,
      handleTmChange,
    },
    availableCounts: Object.keys(yarnSpecs),
    availableMachines: selectedCount ? Object.keys(yarnSpecs[selectedCount] || {}) : [],
    contributionOptions,
  };
};
