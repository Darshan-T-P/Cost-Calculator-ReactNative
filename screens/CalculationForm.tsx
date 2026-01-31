import React from 'react';
import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  SafeAreaView,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { Picker } from '@react-native-picker/picker';
import { useCostCalculation } from '../hooks/useCostCalculation';
import { InputField } from '../components/InputField';

export default function CalculationForm() {
  const {
    states,
    actions,
    availableCounts,
    availableMachines,
    contributionOptions,
  } = useCostCalculation();

  const handleCalculate = () => {
    Alert.alert('Success', 'Calculation successful!');
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.title}>Cost Calculation Form</Text>

        <View style={styles.section}>
          <Text style={styles.label}>Count</Text>
          <View style={styles.pickerContainer}>
            <Picker
              selectedValue={states.selectedCount}
              onValueChange={(itemValue) => actions.setSelectedCount(itemValue)}
            >
              {availableCounts.map((count) => (
                <Picker.Item key={count} label={count} value={count} />
              ))}
            </Picker>
          </View>
        </View>

        <InputField
          label="Fiber"
          value={states.fiber}
          onChangeText={actions.setFiber}
          placeholder="Enter Fiber"
        />

        <InputField
          label="Cleaned Fiber"
          value={states.cleanedFiber}
          editable={false}
          placeholder="Auto-calculated"
        />

        <View style={styles.section}>
          <Text style={styles.label}>Contribution</Text>
          <View style={styles.pickerContainer}>
            <Picker
              selectedValue={states.selectedContribution}
              onValueChange={(itemValue) => actions.setSelectedContribution(itemValue)}
            >
              {contributionOptions.map((opt) => (
                <Picker.Item key={opt} label={opt} value={opt} />
              ))}
            </Picker>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.label}>Machine Type</Text>
          <View style={styles.radioGroup}>
            {availableMachines.map((machine) => (
              <TouchableOpacity
                key={machine}
                style={styles.radioButton}
                onPress={() => actions.setSelectedMachine(machine)}
              >
                <View
                  style={[
                    styles.radioOuter,
                    states.selectedMachine === machine && styles.radioOuterSelected,
                  ]}
                >
                  {states.selectedMachine === machine && <View style={styles.radioInner} />}
                </View>
                <Text style={styles.radioLabel}>{machine}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        <InputField
          label="TM"
          value={states.tm}
          onChangeText={actions.handleTmChange}
          placeholder="Auto-calculated or change to recalculate TPI"
        />

        <InputField
          label="TPI"
          value={states.tpi}
          editable={false}
          placeholder="Auto-calculated from TM"
        />

        <InputField
          label="Spindle Speed"
          value={states.spindleSpeed}
          editable={false}
          placeholder="Auto-calculated from Count and Machine"
        />

        <InputField
          label="Efficiency"
          value={states.efficiency}
          editable={false}
          placeholder="Auto-calculated from Count and Machine"
        />

        <InputField
          label="GPS"
          value={states.gps}
          editable={false}
          placeholder="Auto-filled based on inputs"
        />

        <InputField
          label="Production"
          value={states.production}
          editable={false}
          placeholder="Auto-calculated from GPS and Contribution"
        />

        <InputField
          label="Cost of Production"
          value={states.costOfProduction}
          editable={false}
          placeholder="Auto-filled"
        />

        <TouchableOpacity style={styles.button} onPress={handleCalculate}>
          <Text style={styles.buttonText}>CALCULATE</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#fff',
  },
  container: {
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 24,
    color: '#333',
  },
  section: {
    marginBottom: 16,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
    marginBottom: 4,
  },
  pickerContainer: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    backgroundColor: '#fff',
    overflow: 'hidden',
  },
  radioGroup: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  radioButton: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 16,
    marginBottom: 8,
  },
  radioOuter: {
    height: 20,
    width: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: '#6200ee',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 8,
  },
  radioOuterSelected: {
    borderColor: '#6200ee',
  },
  radioInner: {
    height: 10,
    width: 10,
    borderRadius: 5,
    backgroundColor: '#6200ee',
  },
  radioLabel: {
    fontSize: 16,
    color: '#333',
  },
  button: {
    backgroundColor: '#6200ee',
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 10,
    marginBottom: 30,
    elevation: 2,
    boxShadow: '0px 2px 3.84px rgba(0, 0, 0, 0.25)',
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
