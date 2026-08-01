import React, {useState} from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  TextInput,
  View,
} from 'react-native';
import Icon from 'react-native-vector-icons/Feather';
import type {NativeStackScreenProps} from '@react-navigation/native-stack';
import {useForm, Controller} from 'react-hook-form';
import {zodResolver} from '@hookform/resolvers/zod';
import {z} from 'zod';
import {useTheme} from '@shared/theme';
import {colors, spacing, radii, typography, shadows} from '@shared/theme';
import {Text, Button} from '@shared/components';
import {authService} from '@core/api/services';
import {useAuthStore} from '@features/authentication/store/authStore';
import type {AuthStackParamList} from '@app/navigation/types';

type Props = NativeStackScreenProps<AuthStackParamList, 'Login'>;

const loginSchema = z.object({
  email: z.string().email('Enter a valid email'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});
type LoginForm = z.infer<typeof loginSchema>;

export default function LoginScreen({navigation}: Props) {
  const {theme} = useTheme();
  const login = useAuthStore(s => s.login);
  const [loading, setLoading] = useState(false);
  const [secure, setSecure] = useState(true);

  const {
    control,
    handleSubmit,
    formState: {errors},
  } = useForm<LoginForm>({
    resolver: zodResolver(loginSchema),
    defaultValues: {email: '', password: ''},
  });

  const onSubmit = async (data: LoginForm) => {
    try {
      setLoading(true);
      const result = await authService.login(data.email, data.password);
      await login(result.user, result.accessToken, result.refreshToken);
    } catch {
      /* demo always succeeds */
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView
      style={[styles.flex, {backgroundColor: theme.colors.background}]}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScrollView
        contentContainerStyle={styles.scroll}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <View
            style={[
              styles.logoWrap,
              {backgroundColor: theme.colors.primaryMuted},
            ]}>
            <Icon name="shopping-bag" size={28} color={theme.colors.primary} />
          </View>
          <Text
            style={[
              styles.title,
              {color: theme.colors.text},
            ]}>
            Welcome back
          </Text>
          <Text style={[styles.subtitle, {color: theme.colors.textSecondary}]}>
            Sign in to continue shopping
          </Text>
        </View>

        <View style={styles.form}>
          <View style={styles.fieldWrap}>
            <Text style={[styles.label, {color: theme.colors.textSecondary}]}>
              Email
            </Text>
            <Controller
              control={control}
              name="email"
              render={({field: {onChange, onBlur, value}}) => (
                <View
                  style={[
                    styles.inputRow,
                    {
                      backgroundColor: theme.colors.surface,
                      borderColor: errors.email
                        ? theme.colors.error
                        : theme.colors.border,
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
                    autoCorrect={false}
                    value={value}
                    onChangeText={onChange}
                    onBlur={onBlur}
                  />
                </View>
              )}
            />
            {errors.email && (
              <Text style={[styles.error, {color: theme.colors.error}]}>
                {errors.email.message}
              </Text>
            )}
          </View>

          <View style={styles.fieldWrap}>
            <Text style={[styles.label, {color: theme.colors.textSecondary}]}>
              Password
            </Text>
            <Controller
              control={control}
              name="password"
              render={({field: {onChange, onBlur, value}}) => (
                <View
                  style={[
                    styles.inputRow,
                    {
                      backgroundColor: theme.colors.surface,
                      borderColor: errors.password
                        ? theme.colors.error
                        : theme.colors.border,
                    },
                  ]}>
                  <Icon
                    name="lock"
                    size={18}
                    color={theme.colors.textMuted}
                    style={styles.inputIcon}
                  />
                  <TextInput
                    style={[styles.input, {color: theme.colors.text}]}
                    placeholder="Min 6 characters"
                    placeholderTextColor={theme.colors.textMuted}
                    secureTextEntry={secure}
                    value={value}
                    onChangeText={onChange}
                    onBlur={onBlur}
                  />
                  <Pressable
                    onPress={() => setSecure(p => !p)}
                    hitSlop={8}
                    style={styles.eyeBtn}>
                    <Icon
                      name={secure ? 'eye-off' : 'eye'}
                      size={18}
                      color={theme.colors.textMuted}
                    />
                  </Pressable>
                </View>
              )}
            />
            {errors.password && (
              <Text style={[styles.error, {color: theme.colors.error}]}>
                {errors.password.message}
              </Text>
            )}
          </View>

          <Pressable
            onPress={() => navigation.navigate('ForgotPassword')}
            style={styles.forgotBtn}>
            <Text style={[styles.forgotText, {color: theme.colors.primary}]}>
              Forgot password?
            </Text>
          </Pressable>

          <Button
            onPress={handleSubmit(onSubmit)}
            style={[styles.submitBtn, {backgroundColor: theme.colors.primary}]}
            disabled={loading}>
            <Text style={styles.submitText}>
              {loading ? 'Signing in…' : 'Sign In'}
            </Text>
          </Button>
        </View>

        <View style={styles.dividerRow}>
          <View
            style={[styles.dividerLine, {backgroundColor: theme.colors.border}]}
          />
          <Text
            style={[styles.dividerText, {color: theme.colors.textMuted}]}>
            or continue with
          </Text>
          <View
            style={[styles.dividerLine, {backgroundColor: theme.colors.border}]}
          />
        </View>

        <View style={styles.socialRow}>
          <Pressable
            style={[
              styles.socialBtn,
              {
                backgroundColor: theme.colors.surface,
                borderColor: theme.colors.border,
              },
            ]}>
            <Icon name="chrome" size={20} color={theme.colors.text} />
            <Text style={[styles.socialLabel, {color: theme.colors.text}]}>
              Google
            </Text>
          </Pressable>
          <Pressable
            style={[
              styles.socialBtn,
              {
                backgroundColor: theme.colors.surface,
                borderColor: theme.colors.border,
              },
            ]}>
            <Icon name="smartphone" size={20} color={theme.colors.text} />
            <Text style={[styles.socialLabel, {color: theme.colors.text}]}>
              Apple
            </Text>
          </Pressable>
        </View>

        <View style={styles.bottomRow}>
          <Text style={[styles.bottomText, {color: theme.colors.textSecondary}]}>
            Don't have an account?
          </Text>
          <Pressable onPress={() => navigation.navigate('Register')}>
            <Text style={[styles.bottomLink, {color: theme.colors.primary}]}>
              {' '}
              Sign Up
            </Text>
          </Pressable>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  flex: {flex: 1},
  scroll: {
    flexGrow: 1,
    paddingHorizontal: spacing.xl,
    paddingTop: 80,
    paddingBottom: spacing['3xl'],
  },
  header: {alignItems: 'center', marginBottom: spacing['3xl']},
  logoWrap: {
    width: 56,
    height: 56,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.lg,
  },
  title: {
    fontSize: typography.size['2xl'],
    fontWeight: typography.weight.bold,
  },
  subtitle: {
    fontSize: typography.size.md,
    marginTop: spacing.xs,
  },
  form: {marginBottom: spacing['2xl']},
  fieldWrap: {marginBottom: spacing.lg},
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
  eyeBtn: {padding: spacing.xs},
  error: {
    fontSize: typography.size.xs,
    marginTop: spacing.xs,
  },
  forgotBtn: {alignSelf: 'flex-end', marginBottom: spacing.xl},
  forgotText: {
    fontSize: typography.size.sm,
    fontWeight: typography.weight.medium,
  },
  submitBtn: {
    height: 52,
    borderRadius: radii.md,
    alignItems: 'center',
    justifyContent: 'center',
    ...shadows.sm,
  },
  submitText: {
    color: colors.neutral[0],
    fontSize: typography.size.lg,
    fontWeight: typography.weight.semibold,
  },
  dividerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.xl,
  },
  dividerLine: {flex: 1, height: StyleSheet.hairlineWidth},
  dividerText: {
    fontSize: typography.size.sm,
    marginHorizontal: spacing.md,
  },
  socialRow: {
    flexDirection: 'row',
    gap: spacing.md,
    marginBottom: spacing['3xl'],
  },
  socialBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    height: 48,
    borderRadius: radii.md,
    borderWidth: 1,
    gap: spacing.sm,
  },
  socialLabel: {
    fontSize: typography.size.md,
    fontWeight: typography.weight.medium,
  },
  bottomRow: {
    flexDirection: 'row',
    justifyContent: 'center',
  },
  bottomText: {fontSize: typography.size.md},
  bottomLink: {
    fontSize: typography.size.md,
    fontWeight: typography.weight.semibold,
  },
});
