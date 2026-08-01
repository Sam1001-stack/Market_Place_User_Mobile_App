import React, {useCallback, useEffect, useRef, useState} from 'react';
import {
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

type Props = NativeStackScreenProps<AuthStackParamList, 'OTP'>;

const CODE_LENGTH = 6;

export default function OtpScreen({navigation, route}: Props) {
  const {theme} = useTheme();
  const {email} = route.params;
  const [code, setCode] = useState<string[]>(Array(CODE_LENGTH).fill(''));
  const [loading, setLoading] = useState(false);
  const [resendTimer, setResendTimer] = useState(30);
  const inputs = useRef<(TextInput | null)[]>([]);

  useEffect(() => {
    if (resendTimer <= 0) {
      return;
    }
    const t = setInterval(() => setResendTimer(p => p - 1), 1000);
    return () => clearInterval(t);
  }, [resendTimer]);

  const handleChange = useCallback(
    (text: string, idx: number) => {
      const next = [...code];
      next[idx] = text.slice(-1);
      setCode(next);
      if (text && idx < CODE_LENGTH - 1) {
        inputs.current[idx + 1]?.focus();
      }
    },
    [code],
  );

  const handleKeyPress = useCallback(
    (key: string, idx: number) => {
      if (key === 'Backspace' && !code[idx] && idx > 0) {
        inputs.current[idx - 1]?.focus();
      }
    },
    [code],
  );

  const onVerify = async () => {
    const otp = code.join('');
    if (otp.length < CODE_LENGTH) {
      return;
    }
    try {
      setLoading(true);
      await authService.verifyOtp(otp);
      navigation.navigate('Login');
    } catch {
      /* handle error */
    } finally {
      setLoading(false);
    }
  };

  const onResend = () => {
    setResendTimer(30);
    setCode(Array(CODE_LENGTH).fill(''));
    inputs.current[0]?.focus();
  };

  return (
    <View style={[styles.container, {backgroundColor: theme.colors.background}]}>
      <Pressable onPress={() => navigation.goBack()} style={styles.backBtn}>
        <Icon name="arrow-left" size={22} color={theme.colors.text} />
      </Pressable>

      <View style={styles.iconWrap}>
        <View
          style={[
            styles.iconCircle,
            {backgroundColor: theme.colors.primaryMuted},
          ]}>
          <Icon name="shield" size={28} color={theme.colors.primary} />
        </View>
      </View>

      <Text style={[styles.title, {color: theme.colors.text}]}>
        Enter verification code
      </Text>
      <Text style={[styles.subtitle, {color: theme.colors.textSecondary}]}>
        We sent a 6-digit code to {email}
      </Text>

      <View style={styles.codeRow}>
        {code.map((digit, idx) => (
          <TextInput
            key={idx}
            ref={el => {
              inputs.current[idx] = el;
            }}
            style={[
              styles.codeBox,
              {
                backgroundColor: theme.colors.surface,
                borderColor: digit
                  ? theme.colors.primary
                  : theme.colors.border,
                color: theme.colors.text,
              },
            ]}
            keyboardType="number-pad"
            maxLength={1}
            value={digit}
            onChangeText={t => handleChange(t, idx)}
            onKeyPress={({nativeEvent}) =>
              handleKeyPress(nativeEvent.key, idx)
            }
            selectTextOnFocus
          />
        ))}
      </View>

      <Button
        onPress={onVerify}
        style={[styles.verifyBtn, {backgroundColor: theme.colors.primary}]}
        disabled={loading || code.join('').length < CODE_LENGTH}>
        <Text style={styles.verifyText}>
          {loading ? 'Verifying…' : 'Verify'}
        </Text>
      </Button>

      <View style={styles.resendRow}>
        <Text style={[styles.resendLabel, {color: theme.colors.textSecondary}]}>
          Didn't receive the code?
        </Text>
        {resendTimer > 0 ? (
          <Text style={[styles.timerText, {color: theme.colors.textMuted}]}>
            {' '}
            Resend in {resendTimer}s
          </Text>
        ) : (
          <Pressable onPress={onResend}>
            <Text style={[styles.resendLink, {color: theme.colors.primary}]}>
              {' '}
              Resend Code
            </Text>
          </Pressable>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: spacing.xl,
    paddingTop: 56,
  },
  backBtn: {marginBottom: spacing['2xl']},
  iconWrap: {alignItems: 'center', marginBottom: spacing.xl},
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
  codeRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: spacing.sm,
    marginBottom: spacing['3xl'],
  },
  codeBox: {
    width: 48,
    height: 56,
    borderRadius: radii.md,
    borderWidth: 1.5,
    textAlign: 'center',
    fontSize: typography.size.xl,
    fontWeight: typography.weight.bold,
  },
  verifyBtn: {
    height: 52,
    borderRadius: radii.md,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.xl,
    ...shadows.sm,
  },
  verifyText: {
    color: colors.neutral[0],
    fontSize: typography.size.lg,
    fontWeight: typography.weight.semibold,
  },
  resendRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    flexWrap: 'wrap',
  },
  resendLabel: {fontSize: typography.size.md},
  timerText: {fontSize: typography.size.md},
  resendLink: {
    fontSize: typography.size.md,
    fontWeight: typography.weight.semibold,
  },
});
