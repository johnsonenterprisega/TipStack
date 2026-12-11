import { useState } from 'react';
import {
  View,
  Text,
  Image,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  ActivityIndicator,
  Alert,
  ScrollView,
} from 'react-native';
import { router } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import * as WebBrowser from 'expo-web-browser';
import { authService } from '../../src/services/api';
import { useAuthStore } from '../../src/store';
import { COLORS, FONT_SIZES, SPACING, RADIUS } from '../../src/theme';

WebBrowser.maybeCompleteAuthSession();

export default function LoginScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = async () => {
    const cleanEmail = email.trim().toLowerCase();
    if (!cleanEmail || !password.trim()) {
      Alert.alert('Missing Info', 'Please enter your email and password.');
      return;
    }
    setIsLoading(true);
    try {
      let { data, error } = await authService.signIn(cleanEmail, password);

      // Retry once with trimmed password in case of accidental leading/trailing spaces when pasting
      if (error && password.trim() !== password) {
        const retry = await authService.signIn(cleanEmail, password.trim());
        data = retry.data;
        error = retry.error;
      }

      if (error) {
        Alert.alert('Sign In Failed', error.message);
      } else {
        if (data?.session) {
          useAuthStore.getState().setSession(data.session);
        }
        router.replace('/(tabs)/home');
      }
    } catch (e: any) {
      Alert.alert('Sign In Failed', e?.message || 'Unable to sign in. Please check your connection and try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <ScrollView contentContainerStyle={styles.scrollContent} keyboardShouldPersistTaps="handled">
          {/* Back */}
          <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
            <Text style={styles.backText}>← Back</Text>
          </TouchableOpacity>

          {/* Header */}
          <View style={styles.header}>
            <Image
              source={require('../../assets/logo.png')}
              style={styles.logoImg}
              resizeMode="contain"
            />
            <Text style={styles.title}>Welcome Back</Text>
            <Text style={styles.subtitle}>Earn it. Track it. Stack it.</Text>
          </View>

          {/* Email Form */}
          <View style={styles.form}>
            <View style={styles.inputGroup}>
              <Text style={styles.label}>Email</Text>
              <TextInput
                style={styles.input}
                placeholder="you@email.com"
                placeholderTextColor={COLORS.textMuted}
                value={email}
                onChangeText={setEmail}
                keyboardType="email-address"
                autoCapitalize="none"
                autoCorrect={false}
                spellCheck={false}
                textContentType="emailAddress"
                autoComplete="email"
                returnKeyType="next"
              />
            </View>
            <View style={styles.inputGroup}>
              <View style={styles.passwordHeaderRow}>
                <Text style={styles.label}>Password</Text>
                <TouchableOpacity
                  onPress={() =>
                    router.push({
                      pathname: '/(auth)/forgot-password',
                      params: { email: email.trim() },
                    })
                  }
                  activeOpacity={0.7}
                >
                  <Text style={styles.forgotPasswordText}>Forgot Password?</Text>
                </TouchableOpacity>
              </View>
              <View style={styles.passwordInputRow}>
                <TextInput
                  style={styles.passwordInput}
                  placeholder="Your password"
                  placeholderTextColor={COLORS.textMuted}
                  value={password}
                  onChangeText={setPassword}
                  secureTextEntry={!showPassword}
                  autoCapitalize="none"
                  autoCorrect={false}
                  spellCheck={false}
                  textContentType="password"
                  autoComplete="password"
                  returnKeyType="done"
                  onSubmitEditing={handleLogin}
                />
                <TouchableOpacity
                  onPress={() => setShowPassword((prev) => !prev)}
                  style={styles.passwordToggleBtn}
                  activeOpacity={0.7}
                  accessibilityLabel={showPassword ? 'Hide password' : 'Show password'}
                >
                  <Text style={styles.passwordToggleText}>
                    {showPassword ? 'Hide' : 'Show'}
                  </Text>
                </TouchableOpacity>
              </View>
            </View>

            <TouchableOpacity
              style={[styles.button, isLoading && styles.buttonDisabled]}
              onPress={handleLogin}
              disabled={isLoading}
              activeOpacity={0.85}
            >
              {isLoading ? (
                <ActivityIndicator color="#fff" />
              ) : (
                <Text style={styles.buttonText}>Sign In 💸</Text>
              )}
            </TouchableOpacity>

            <TouchableOpacity onPress={() => router.push('/(auth)/signup')} style={styles.signupLink}>
              <Text style={styles.signupLinkText}>
                No account yet?{' '}
                <Text style={{ color: COLORS.primary, fontWeight: '600' }}>Sign Up Free</Text>
              </Text>
            </TouchableOpacity>

            {/* Security Trust Seal */}
            <View style={styles.securityTrustBadge}>
              <Text style={styles.securityTrustText}>
                🔒 256-Bit Encrypted • Zero Bank Logins Required • 100% Private
              </Text>
            </View>

            <Text style={{ fontSize: 11, color: COLORS.textMuted, textAlign: 'center', marginTop: SPACING.md }}>
              © {new Date().getFullYear()} Johnson Enterprise Tech, LLC
            </Text>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  scrollContent: { flexGrow: 1, paddingHorizontal: SPACING.xl },
  backButton: { paddingTop: SPACING.base },
  backText: { color: COLORS.primary, fontSize: FONT_SIZES.base },
  header: { paddingTop: SPACING.base, paddingBottom: SPACING.lg, alignItems: 'center' },
  logoImg: { width: 96, height: 96, borderRadius: RADIUS.lg, marginBottom: SPACING.sm },
  title: { fontSize: FONT_SIZES['2xl'], fontWeight: '800', color: COLORS.textPrimary, marginBottom: 2, letterSpacing: -0.5 },
  subtitle: { fontSize: FONT_SIZES.sm, color: COLORS.textSecondary, textAlign: 'center' },
  socialGroup: { gap: SPACING.sm, marginBottom: SPACING.base },
  socialButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: SPACING.sm,
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: RADIUS.lg,
    paddingVertical: SPACING.base,
  },
  appleButton: { backgroundColor: '#FFFFFF' },
  socialIcon: { fontSize: FONT_SIZES.md, fontWeight: '900', color: COLORS.textPrimary },
  socialText: { fontSize: FONT_SIZES.base, fontWeight: '600', color: COLORS.textPrimary },
  appleText: { color: '#000000' },
  divider: { flexDirection: 'row', alignItems: 'center', gap: SPACING.sm, marginBottom: SPACING.base },
  dividerLine: { flex: 1, height: 1, backgroundColor: COLORS.border },
  dividerText: { fontSize: FONT_SIZES.xs, color: COLORS.textMuted, fontWeight: '500' },
  form: { gap: SPACING.base },
  inputGroup: { gap: SPACING.xs },
  passwordHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  forgotPasswordText: {
    fontSize: FONT_SIZES.xs,
    color: COLORS.primary,
    fontWeight: '600',
  },
  label: { fontSize: FONT_SIZES.xs, fontWeight: '600', color: COLORS.textSecondary, textTransform: 'uppercase', letterSpacing: 0.8 },
  input: {
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: RADIUS.md,
    padding: SPACING.base,
    fontSize: FONT_SIZES.base,
    color: COLORS.textPrimary,
  },
  passwordInputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: RADIUS.md,
  },
  passwordInput: {
    flex: 1,
    padding: SPACING.base,
    fontSize: FONT_SIZES.base,
    color: COLORS.textPrimary,
  },
  passwordToggleBtn: {
    paddingHorizontal: SPACING.base,
    paddingVertical: SPACING.sm,
    justifyContent: 'center',
    alignItems: 'center',
  },
  passwordToggleText: {
    fontSize: FONT_SIZES.xs,
    fontWeight: '700',
    color: COLORS.primary,
  },
  button: {
    backgroundColor: COLORS.primary,
    paddingVertical: SPACING.base,
    borderRadius: RADIUS.xl,
    alignItems: 'center',
    marginTop: SPACING.xs,
  },
  buttonDisabled: { opacity: 0.6 },
  buttonText: { fontSize: FONT_SIZES.md, fontWeight: '700', color: '#FFFFFF' },
  signupLink: { alignItems: 'center', paddingVertical: SPACING.sm },
  signupLinkText: { color: COLORS.textSecondary, fontSize: FONT_SIZES.base },
  securityTrustBadge: {
    backgroundColor: COLORS.surfaceElevated,
    borderColor: COLORS.border,
    borderWidth: 1,
    borderRadius: RADIUS.md,
    paddingVertical: 8,
    paddingHorizontal: 12,
    alignItems: 'center',
    marginTop: SPACING.sm,
  },
  securityTrustText: {
    fontSize: 10,
    fontWeight: '700',
    color: COLORS.textSecondary,
    textAlign: 'center',
  },
});
