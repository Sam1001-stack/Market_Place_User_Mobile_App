import React, {useState} from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  StyleSheet,
  TextInput,
  View,
} from 'react-native';
import Icon from 'react-native-vector-icons/Feather';
import type {NativeStackScreenProps} from '@react-navigation/native-stack';
import {useTheme} from '@shared/theme';
import {colors, spacing, radii, typography, shadows} from '@shared/theme';
import {Text, Button} from '@shared/components';
import {authService} from '@core/api/services';
import type {AuthStackParamList} from '@app/navigation/types';

type Props = NativeStackScreenProps<AuthStackParamList, 'ForgotPassword'>;

export default function ForgotPasswordScreen({navigation}: Props) {
  const {theme} = useTheme();
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);

  const onSubmit = async () => {
    if (!email.includes('@')) {
      return;
    }
    try {
      setLoading(true);
      await authService.forgotPassword(email);
      setSent(true);
    } catch {
      /* demo */
    } finally {
      setLoading(false);
    }
  };

  if (sent) {
    return (
      <View
        style={[styles.container, {backgroundColor: theme.colors.background}]}>
        <View style={styles.sentWrap}>
          <View
            style={[
              styles.checkCircle,
              {backgroundColor: colors.semantic.successSoft},
            ]}>
            <Icon
              name="check"
              size={32}
              color={colors.semantic.success}
            />
          </View>
          <Text style={[styles.sentTitle, {color: theme.colors.text}]}>
            Check your email
          </Text>
          <Text
            style={[
              styles.sentSubtitle,
              {color: theme.colors.textSecondary},
            ]}>
            We sent a password reset link to {email}
          </Text>
          <Button
            onPress={() => navigation.navigate('Login')}
            style={[styles.btn, {backgroundColor: theme.colors.primary}]}>
            <Text style={styles.btnText}>Back to Sign In</Text>
          </Button>
        </View>
      </View>
    );
  }

  return (
    <KeyboardAvoidingView
      style={[styles.container, {backgroundColor: theme.colors.background}]}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <Pressable onPress={() => navigation.goBack()} style={styles.backBtn}>
        <Icon name="arrow-left" size={22} color={theme.colors.text} />
      </Pressable>

      <View style={styles.iconRow}>
        <View
          style={[
            styles.iconCircle,
            {backgroundColor: theme.colors.primaryMuted},
          ]}>
          <Icon name="key" size={28} color={theme.colors.primary} />
        </View>
      </View>

      <Text style={[styles.title, {color: theme.colors.text}]}>
        Forgot password?
      </Text>
      <Text style={[styles.subtitle, {color: theme.colors.textSecondary}]}>
        Enter your email and we'll send you a reset link
      </Text>

      <View style={styles.fieldWrap}>
        <Text style={[styles.label, {color: theme.colors.textSecondary}]}>
          Email address
        </Text>
        <View
          style={[
            styles.inputRow,
            {
              backgroundColor: theme.colors.surface,
              borderColor: theme.colors.border,
            },
          ]}>
          <Icon
            name="mail"
            size={18}
            color={theme.colors.textMuted}
            style={styles.inputIcon}
          />
          <TextInput
            style={[styles.input, {color: theme.colors.text}]}
            placeholder="you@example.com"
            placeholderTextColor={theme.colors.textMuted}
            keyboardType="email-address"
            autoCapitalize="none"
            value={email}
            onChangeText={setEmail}
          />
        </View>
      </View>

      <Button
        onPress={onSubmit}
        style={[styles.btn, {backgroundColor: theme.colors.primary}]}
        disabled={loading}>
        <Text style={styles.btnText}>
          {loading ? 'Sending…' : 'Send Reset Link'}
        </Text>
      </Button>

      <Pressable
        onPress={() => navigation.navigate('Login')}
        style={styles.backLink}>
        <Icon name="arrow-left" size={16} color={theme.colors.primary} />
        <Text style={[styles.backLinkText, {color: theme.colors.primary}]}>
          {' '}
          Back to Sign In
        </Text>
      </Pressable>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: spacing.xl,
    paddingTop: 56,
  },
  backBtn: {marginBottom: spacing['2xl']},
  iconRow: {alignItems: 'center', marginBottom: spacing.xl},
  iconCircle: {
    width: 64,
    height: 64,
    borderRadius: 32,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: typography.size['2xl'],
    fontWeight: typography.weight.bold,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: typography.size.md,
    textAlign: 'center',
    marginTop: spacing.sm,
    marginBottom: spacing['3xl'],
  },
  fieldWrap: {marginBottom: spacing.xl},
  label: {
    fontSize: typography.size.sm,
    fontWeight: typography.weight.medium,
    marginBottom: spacing.sm,
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderRadius: radii.md,
    height: 52,
    paddingHorizontal: spacing.lg,
  },
  inputIcon: {marginRight: spacing.md},
  input: {
    flex: 1,
    fontSize: typography.size.md,
    height: '100%',
  },
  btn: {
    height: 52,
    borderRadius: radii.md,
    alignItems: 'center',
    justifyContent: 'center',
    ...shadows.sm,
  },
  btnText: {
    color: colors.neutral[0],
    fontSize: typography.size.lg,
    fontWeight: typography.weight.semibold,
  },
  backLink: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: spacing.xl,
  },
  backLinkText: {
    fontSize: typography.size.md,
    fontWeight: typography.weight.medium,
  },
  sentWrap: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: spacing.xl,
  },
  checkCircle: {
    width: 80,
    height: 80,
    borderRadius: 40,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.xl,
  },
  sentTitle: {
    fontSize: typography.size['2xl'],
    fontWeight: typography.weight.bold,
    marginBottom: spacing.sm,
  },
  sentSubtitle: {
    fontSize: typography.size.md,
    textAlign: 'center',
    marginBottom: spacing['3xl'],
  },
});
