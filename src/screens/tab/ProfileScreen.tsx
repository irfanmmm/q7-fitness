import { ScrollView, StyleSheet, Text, View } from 'react-native';
import React from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors } from '../../utils/colors';

const ProfileScreen = () => {
  return (
    <SafeAreaView style={styles.container} edges={['top', 'bottom']}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <Text style={styles.appTitle}>Q7 Fitness</Text>
        <Text style={styles.subtitle}>Fitness • Strength • Wellness</Text>

        {/* About Card */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>🏋️ About Us</Text>
          <Text style={styles.cardText}>
            Q7 Fitness is a modern fitness and wellness center committed to
            helping individuals achieve a healthier, stronger lifestyle. Our
            mission is to deliver professional training, personalized fitness
            programs, and a motivating environment that supports every fitness
            journey whether you are a beginner or an experienced athlete.
          </Text>

          <Text style={styles.cardText}>
            With expert trainers, structured workout plans, and guided online
            sessions available 24×7, Q7 Fitness focuses on weight loss, strength
            training, endurance building, and overall well-being.
          </Text>
        </View>

        {/* Features Card */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>🔥 What We Offer</Text>

          <Text style={styles.listItem}>• Personalized workout plans</Text>
          <Text style={styles.listItem}>• Weight loss & strength training</Text>
          <Text style={styles.listItem}>• Online & live training sessions</Text>
          {/* <Text style={styles.listItem}>
            • Progress tracking via mobile app
          </Text> */}
          <Text style={styles.listItem}>• Secure 24×7 access</Text>
        </View>

        {/* Contact Card */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>📞 Contact Information</Text>

          <Text style={styles.cardText}>
            📍 Reema Avenue, Kaloor Road,{'\n'}
            Near MIMS Hospital, Calicut, Kerala
          </Text>

          <Text style={styles.cardText}>📱 97784 24639</Text>
          <Text style={styles.cardText}>📧 info@q7fitness.com</Text>
          <Text style={styles.cardText}>🕒 Online Services: 24×7</Text>
        </View>

        {/* Footer */}
        <Text style={styles.footerText}>
          Fitness is not just a routine — it’s a way of life
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
};

export default ProfileScreen;
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.bg,
  },
  scrollContent: {
    padding: 20,
    paddingBottom: 80,
  },

  appTitle: {
    fontSize: 26,
    fontWeight: 'bold',
    color: colors.purple_text,
    textAlign: 'center',
  },
  subtitle: {
    textAlign: 'center',
    color: colors.purewhite,
    opacity: 0.7,
    marginBottom: 25,
  },

  card: {
    backgroundColor: colors.input_bg || '#1f1f1f',
    borderRadius: 16,
    padding: 16,
    marginBottom: 20,

    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 4,
  },

  cardTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: colors.purple_text,
    marginBottom: 10,
  },

  cardText: {
    color: colors.purewhite,
    lineHeight: 22,
    marginBottom: 8,
  },

  listItem: {
    color: colors.purewhite,
    lineHeight: 24,
    marginLeft: 6,
  },

  footerText: {
    textAlign: 'center',
    color: colors.purewhite,
    opacity: 0.6,
    marginTop: 0,
  },
});
