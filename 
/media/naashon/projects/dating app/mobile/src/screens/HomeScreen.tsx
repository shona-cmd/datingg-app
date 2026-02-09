
import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Image,
  Dimensions,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { HeartIcon, SparklesIcon, ShieldCheckIcon, MapPinIcon } from 'react-native-heroicons/solid';

type RootStackParamList = {
  Home: undefined;
  Login: undefined;
  Register: undefined;
  Premium: undefined;
};

const { width } = Dimensions.get('window');

export default function HomeScreen() {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();

  return (
    <ScrollView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.logoContainer}>
          <HeartIcon size={32} color="#ed751c" />
          <Text style={styles.logoText}>Love Uganda</Text>
        </View>
        <TouchableOpacity
          style={styles.loginButton}
          onPress={() => navigation.navigate('Login')}
        >
          <Text style={styles.loginButtonText}>Login</Text>
        </TouchableOpacity>
      </View>

      {/* Hero Section */}
      <View style={styles.hero}>
        <Text style={styles.heroTitle}>
          Find Your Perfect Match{'\n'}
          <Text style={styles.heroTitleHighlight}>in Uganda</Text>
        </Text>
        <Text style={styles.heroSubtitle}>
          Join thousands of Ugandans finding love, meaningful connections, and lasting relationships.
        </Text>
        
        <TouchableOpacity
          style={styles.ctaButton}
          onPress={() => navigation.navigate('Register')}
        >
          <Text style={styles.ctaButtonText}>Start Your Journey</Text>
        </TouchableOpacity>
      </View>

      {/* Stats */}
      <View style={styles.statsContainer}>
        <View style={styles.statItem}>
          <Text style={styles.statNumber}>50K+</Text>
          <Text style={styles.statLabel}>Active Users</Text>
        </View>
        <View style={styles.statItem}>
          <Text style={styles.statNumber}>10K+</Text>
          <Text style={styles.statLabel}>Matches Made</Text>
        </View>
        <View style={styles.statItem}>
          <Text style={styles.statNumber}>5K+</Text>
          <Text style={styles.statLabel}>Happy Couples</Text>
        </View>
      </View>

      {/* Features Section */}
      <View style={styles.featuresSection}>
        <Text style={styles.sectionTitle}>Why Choose Love Uganda?</Text>
        
        <View style={styles.featureCard}>
          <View style={styles.featureIcon}>
            <SparklesIcon size={32} color="#ed751c" />
          </View>
          <Text style={styles.featureTitle}>Smart Matching</Text>
          <Text style={styles.featureDescription}>
            Our AI-powered algorithm considers your preferences, location, and interests to find your perfect match.
          </Text>
        </View>

        <View style={styles.featureCard}>
          <View style={[styles.featureIcon, { backgroundColor: '#dcfce7' }]}>
            <ShieldCheckIcon size={32} color="#22c55e" />
          </View>
          <Text style={styles.featureTitle}>Safe & Secure</Text>
          <Text style={styles.featureDescription}>
            Your safety is our priority. All profiles are verified, and we have robust security measures in place.
          </Text>
        </View>

        <View style={styles.featureCard}>
          <View style={[styles.featureIcon, { backgroundColor: '#fce7f3' }]}>
            <MapPinIcon size={32} color="#ec4899" />
          </View>
          <Text style={styles.featureTitle}>Local Connections</Text>
          <Text style={styles.featureDescription}>
            Connect with people from Kampala, Entebbe, Jinja, and all across Uganda.
          </Text>
        </View>
      </View>

      {/* How It Works */}
      <View style={styles.howItWorksSection}>
        <Text style={styles.sectionTitle}>How It Works</Text>
        
        <View style={styles.stepsContainer}>
          <View style={styles.stepItem}>
            <View style={styles.stepNumber}>
              <Text style={styles.stepNumberText}>1</Text>
            </View>
            <Text style={styles.stepTitle}>Create Profile</Text>
            <Text style={styles.stepDescription}>Sign up and tell us about yourself</Text>
          </View>

          <View style={styles.stepItem}>
            <View style={styles.stepNumber}>
              <Text style={styles.stepNumberText}>2</Text>
            </View>
            <Text style={styles.stepTitle}>Set Preferences</Text>
            <Text style={styles.stepDescription}>Choose what you're looking for</Text>
          </View>

          <View style={styles.stepItem}>
            <View style={styles.stepNumber}>
              <Text style={styles.stepNumberText}>3</Text>
            </View>
            <Text style={styles.stepTitle}>Start Swiping</Text>
            <Text style={styles.stepDescription}>Discover matches near you</Text>
          </View>

          <View style={styles.stepItem}>
            <View style={styles.stepNumber}>
              <Text style={styles.stepNumberText}>4</Text>
            </View>
            <Text style={styles.stepTitle}>Connect</Text>
            <Text style={styles.stepDescription}>Chat and build relationships</Text>
          </View>
        </View>
      </View>

      {/* CTA Section */}
      <View style={styles.ctaSection}>
        <Text style={styles.ctaSectionTitle}>Ready to Find Love?</Text>
        <Text style={styles.ctaSectionSubtitle}>
          Join thousands of Ugandans who have already found their perfect match.
        </Text>
        <TouchableOpacity
          style={styles.ctaSectionButton}
          onPress={() => navigation.navigate('Register')}
        >
          <Text style={styles.ctaSectionButtonText}>Get Started Free</Text>
        </TouchableOpacity>
      </View>

      {/* Footer */}
      <View style={styles.footer}>
        <View style={styles.footerLogo}>
          <HeartIcon size={24} color="#ed751c" />
          <Text style={styles.footerLogoText}>Love Uganda</Text>
        </View>
        <Text style={styles.footerText}>
          The #1 dating app for Ugandans. Find love, connections, and meaningful relationships.
        </Text>
        <Text style={styles.copyright}>
          © 2024 Love Uganda. All rights reserved.
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 60,
    paddingBottom: 20,
    backgroundColor: '#fff',
  },
  logoContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  logoText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1f2937',
    marginLeft: 8,
  },
  loginButton: {
    paddingHorizontal: 24,
    paddingVertical: 10,
    borderRadius: 25,
    backgroundColor: '#ed751c',
  },
  loginButtonText: {
    color: '#fff',
    fontWeight: '600',
  },
  hero: {
    paddingHorizontal: 20,
    paddingVertical: 40,
    alignItems: 'center',
  },
  heroTitle: {
    fontSize: 36,
    fontWeight: 'bold',
    color: '#1f2937',
    textAlign: 'center',
  },
  heroTitleHighlight: {
    color: '#ed751c',
  },
  heroSubtitle: {
    fontSize: 16,
    color: '#6b7280',
    textAlign: 'center',
    marginTop: 16,
    paddingHorizontal: 20,
  },
  ctaButton: {
    marginTop: 24,
    paddingHorizontal: 32,
    paddingVertical: 16,
    borderRadius: 25,
    backgroundColor: '#ed751c',
  },
  ctaButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingHorizontal: 20,
    paddingVertical: 30,
    backgroundColor: '#fefce8',
  },
  statItem: {
    alignItems: 'center',
  },
  statNumber: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#ed751c',
  },
  statLabel: {
    fontSize: 14,
    color: '#6b7280',
    marginTop: 4,
  },
  featuresSection: {
    paddingHorizontal: 20,
    paddingVertical: 40,
  },
  sectionTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#1f2937',
    textAlign: 'center',
    marginBottom: 30,
  },
  featureCard: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 24,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
    alignItems: 'center',
  },
  featureIcon: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: '#ffedd5',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  featureTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#1f2937',
    marginBottom: 8,
  },
  featureDescription: {
    fontSize: 14,
    color: '#6b7280',
    textAlign: 'center',
  },
  howItWorksSection: {
    paddingHorizontal: 20,
    paddingVertical: 40,
    backgroundColor: '#f9fafb',
  },
  stepsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  stepItem: {
    width: '48%',
    alignItems: 'center',
    marginBottom: 24,
  },
  stepNumber: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#ed751c',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  stepNumberText: {
    color: '#fff',
    fontSize: 20,
    fontWeight: 'bold',
  },
  stepTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1f2937',
    marginBottom: 4,
  },
  stepDescription: {
    fontSize: 13,
    color: '#6b7280',
    textAlign: 'center',
  },
  ctaSection: {
    paddingHorizontal: 20,
    paddingVertical: 50,
    backgroundColor: '#ed751c',
    alignItems: 'center',
  },
  ctaSectionTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#fff',
    textAlign: 'center',
  },
  ctaSectionSubtitle: {
    fontSize: 16,
    color: 'rgba(255,255,255,0.9)',
    textAlign: 'center',
    marginTop: 12,
    marginBottom: 24,
  },
  ctaSectionButton: {
    paddingHorizontal: 32,
    paddingVertical: 16,
    borderRadius: 25,
    backgroundColor: '#fff',
  },
  ctaSectionButtonText: {
    color: '#ed751c',
    fontSize: 18,
    fontWeight: '600',
  },
  footer: {
    paddingHorizontal: 20,
    paddingVertical: 40,
    backgroundColor: '#1f2937',
  },
  footerLogo: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  footerLogoText: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#fff',
    marginLeft: 8,
  },
  footerText: {
    fontSize: 14,
    color: '#9ca3af',
    marginBottom: 24,
  },
  copyright: {
    fontSize: 14,
    color: '#6b7280',
  },
});

