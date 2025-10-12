import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
// Using placeholders for icons since we don't have the actual icon library details
import Icon from 'react-native-vector-icons/Ionicons'; 

const AppFooter = ({ currentScreen, totalScreens, onNext, onPrev }) => {
  return (
    <View style={styles.footerContainer}>
      <View style={styles.footerInner}>
        {/* Home Icon */}
        <TouchableOpacity style={styles.iconButton}>
          <Icon name="home-outline" size={24} color="#666" />
        </TouchableOpacity>

        <View style={styles.pageIndicator}>
          {/* Previous Button */}
          <TouchableOpacity style={styles.arrowButton} onPress={onPrev} disabled={currentScreen <= 1}>
            <Icon name="chevron-back-outline" size={24} color={currentScreen <= 1 ? '#CCC' : '#000'} />
          </TouchableOpacity>

          {/* Page Count */}
          <Text style={styles.pageText}>{currentScreen} of {totalScreens}</Text>

          {/* Next Button */}
          <TouchableOpacity style={styles.arrowButton} onPress={onNext} disabled={currentScreen >= totalScreens}>
            <Icon name="chevron-forward-outline" size={24} color={currentScreen >= totalScreens ? '#CCC' : '#000'} />
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  footerContainer: {
    width: '100%',
    backgroundColor: '#FFF',
    borderTopWidth: 1,
    borderTopColor: '#EEE',
    paddingVertical: 10,
  },
  footerInner: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 30,
  },
  iconButton: {
    padding: 5,
  },
  pageIndicator: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  arrowButton: {
    paddingHorizontal: 10,
    paddingVertical: 5,
  },
  pageText: {
    fontSize: 16,
    color: '#333',
    marginHorizontal: 10,
  }
});

export default AppFooter;

