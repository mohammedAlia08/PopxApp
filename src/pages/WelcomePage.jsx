import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import AppFooter from '../components/AppFooter';
import ProgressStepper from '../components/ProgressStepper';

const WelcomeScreen = ({ navigation }) => {
  const handleNext = () => {
    // Navigate from 1 of 4 to 2 of 4 (Login)
    navigation.navigate('Login');
  };

  return (
    <View style={styles.container}>
      {/* 1. Progress Stepper Area (Top) */}
      <ProgressStepper currentStep={1} totalSteps={6} /> 

      {/* 2. Content Area */}
      <View style={styles.contentArea}>
        <Text style={styles.header}>Welcome to PopX</Text>
        <Text style={styles.subtitle}>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit,
        </Text>
      </View>

      {/* 3. Button Area */}
      <View style={styles.buttonArea}>
        <TouchableOpacity
          style={[styles.button, styles.primaryButton]}
          onPress={() => navigation.navigate('CreateAccount')}
        >
          <Text style={styles.primaryButtonText}>Create Account</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.button, styles.secondaryButton]}
          onPress={() => navigation.navigate('Login')}
        >
          <Text style={styles.secondaryButtonText}>Already Registered? Login</Text>
        </TouchableOpacity>
      </View>
      
      {/* 4. Footer Navigation */}
      <AppFooter 
        currentScreen={1} 
        totalScreens={4} 
        onNext={handleNext} 
        onPrev={() => {}} // No previous screen on step 1
      />
    </View>
  );
};

// ... (Styles remain similar to the previous answer, ensure to set flex: 1 for container)
const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#FFF',
        justifyContent: 'space-between', 
    },
    contentArea: {
        marginTop: '60%', // Push down below the stepper
        paddingHorizontal: 30,
        marginBottom: 30,
    },
    header: {
        fontSize: 32,
        fontWeight: 'bold',
        color: '#000',
        marginBottom: 10,
    },
    subtitle: {
        fontSize: 18,
        color: '#666',
    },
    buttonArea: {
        paddingHorizontal: 30,
        marginBottom: 30,
        width: '100%',
    },
    button: {
        paddingVertical: 18,
        borderRadius: 8,
        alignItems: 'center',
        marginBottom: 15,
    },
    primaryButton: {
        backgroundColor: '#004A7F', // Dark Blue
    },
    primaryButtonText: {
        color: '#FFF',
        fontSize: 16,
        fontWeight: '600',
    },
    secondaryButton: {
        backgroundColor: '#E0E0FF', // Light Lavender/Purple
    },
    secondaryButtonText: {
        color: '#004A7F', 
        fontSize: 16,
        fontWeight: '600',
    },
});

export default WelcomeScreen;