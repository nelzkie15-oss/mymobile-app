import { Image } from 'expo-image';
import React, { useState } from 'react';
import { ScrollView, TextInput, View, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { HelloWave } from '@/components/HelloWave';
import ParallaxScrollView from '@/components/ParallaxScrollView';
import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';
import { ExternalLink } from '@/components/ExternalLink';
import styles from '@/components/Style';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

export default function HomeScreen() {
  const navigation = useNavigation<NavigationProp>();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [usernameFocused, setUsernameFocused] = useState(false);
  const [passwordFocused, setPasswordFocused] = useState(false);

  const handleLogin = () => {
    alert('login successfully!!!');
    console.log('Login pressed', { username, password });
  };

  return (
    <ParallaxScrollView
      headerBackgroundColor={{ light: '#A1CEDC', dark: '#1D3D47' }}
      headerImage={
        <Image
          source={require('@/assets/images/profile.png')}
          style={styles.profileImage}
        />
      }
    >
      <ThemedView style={styles.titleContainer}>
        <HelloWave />
        <ThemedText style={styles.title}>Register Page</ThemedText>
      </ThemedView>

      {/* 👇 Add ScrollView for all form fields */}
      <ScrollView
        contentContainerStyle={{ paddingBottom: 40 }}
        showsVerticalScrollIndicator={true}
      >
        <ThemedView style={styles.stepContainer}>
          <ThemedText type="subtitle">Please fill up information!</ThemedText>

          <View style={styles.inputContainer}>
            <ThemedText
              style={[
                styles.username,
                (usernameFocused || username) && styles.labelActive,
              ]}
            >
              Full Name
            </ThemedText>
            <View
              style={[
                styles.inputWrapper,
                usernameFocused && styles.inputWrapperFocused,
              ]}
            >
              <Ionicons
                name="person-outline"
                size={20}
                color={usernameFocused ? '#007AFF' : '#666'}
                style={styles.inputIcon}
              />
              <TextInput
                style={styles.textInput}
                value={username}
                onChangeText={setUsername}
                onFocus={() => setUsernameFocused(true)}
                onBlur={() => setUsernameFocused(false)}
                placeholder="Enter your full name"
                placeholderTextColor="#999"
                autoCapitalize="none"
                autoCorrect={false}
              />
            </View>
          </View>


          {/* Inputs */}
          {/* Full Name */}
        <View style={styles.inputContainer}>
          <ThemedText style={[
            styles.username,
            (usernameFocused || username) && styles.labelActive
          ]}>
            Username
          </ThemedText>
          <View style={[
            styles.inputWrapper,
            usernameFocused && styles.inputWrapperFocused
          ]}>
            <Ionicons
              name="person-outline"
              size={20}
              color={usernameFocused ? '#007AFF' : '#666'}
              style={styles.inputIcon}
            />
            <TextInput
              style={styles.textInput}
              value={username}
              onChangeText={setUsername}
              onFocus={() => setUsernameFocused(true)}
              onBlur={() => setUsernameFocused(false)}
              placeholder="Enter your username"
              placeholderTextColor="#999"
              autoCapitalize="none"
              autoCorrect={false}
            />
          </View>
        </View>


          <View style={styles.inputContainer}>
            <ThemedText style={[
              styles.username,
              (passwordFocused || password) && styles.labelActive
            ]}>
              Password
            </ThemedText>
            <View style={[
              styles.inputWrapper,
              passwordFocused && styles.inputWrapperFocused
            ]}>
              <Ionicons
                name="lock-closed-outline"
                size={20}
                color={passwordFocused ? '#007AFF' : '#666'}
                style={styles.inputIcon}
              />
              <TextInput
                    style={styles.textInput}
                    value={password}
                    onChangeText={setPassword}
                    onFocus={() => setPasswordFocused(true)}
                    onBlur={() => setPasswordFocused(false)}
                    placeholder="Enter your password"
                    placeholderTextColor="#999"
                    secureTextEntry
                    autoCapitalize="none"
                    autoCorrect={false}
              />
            </View>
          </View>


          {/* Add more input fields (Address, Username, Password) the same way */}

          {/* Button */}
          <TouchableOpacity
            style={[
              styles.loginButton,
              (!username || !password) && styles.loginButtonDisabled,
            ]}
            onPress={handleLogin}
            disabled={!username || !password}
            activeOpacity={0.7}
          >
            <ThemedText style={styles.loginButtonText}>Register</ThemedText>
          </TouchableOpacity>

          {/* Link */}
          <ThemedText style={styles.register}>
            Already have an account?{' '}
                 <TouchableOpacity onPress={() => navigation.navigate('index')}>
                    <ThemedText style={styles.hyperlink}>Login here.</ThemedText>
                  </TouchableOpacity>
          </ThemedText>
        </ThemedView>
      </ScrollView>
    </ParallaxScrollView>
  );
}
