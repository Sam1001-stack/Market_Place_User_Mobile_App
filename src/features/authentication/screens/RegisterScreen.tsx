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

type Props = NativeStackScreenProps<AuthStackParamList, 'Register'>;

const registerSchema = z.object({
  firstName: z.string().min(1, 'First name is required'),
  lastName: z.string().min(1, 'Last name is required'),
  email: z.string().email('Enter a valid email'),
  phone: z.string().min(7, 'Enter a valid phone number'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});
type RegisterForm = z.infer<typeof registerSchema>;

export default function RegisterScreen({navigation}: Props) {
  const {theme} = useTheme();
  const login = useAuthStore(s => s.login);
  const [loading, setLoading] = useState(false);
  const [secure, setSecure] = useState(true);

  const {
    control,
    handleSubmit,
    formState: {errors},
  } = useForm<RegisterForm>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      firstName: '',
      lastName: '',
      email: '',
      phone: '',
      password: '',
    },
  });

  const onSubmit = async (data: RegisterForm) => {
    try {
      setLoading(true);
      const result = await authService.register(data);
      await login(result.user, result.accessToken, result.refreshToken);
    } catch {
      /* demo always succeeds */
    } finally {
      setLoading(false);
    }
  };

  const renderField = (
    name: keyof RegisterForm,
    label: string,
    icon: string,
    opts?: {
      keyboard?: TextInput['props']['keyboardType'];
      secure?: boolean;
      autoCapitalize?: TextInput['props']['autoCapitalize'];
      placeholder?: string;
    },
  ) => (
    <View style={styles.fieldWrap}>
      <Text style={[styles.label, {color: theme.colors.textSecondary}]}>
        {label}
      </Text>
      <Controller
        control={control}
        name={name}
        render={({field: {onChange, onBlur, value}}) => (
          <View
            style={[
              styles.inputRow,
              {
                backgroundColor: theme.colors.surface,
                borderColor: errors[name]
                  ? theme.colors.error
                  : theme.colors.border,
              },
            ]}>
            <Icon
              name={icon}
              size={18}
              color={theme.colors.textMuted}
              style={styles.inputIcon}
            />
            <TextInput
              style={[styles.input, {color: theme.colors.text}]}
              placeholder={opts?.placeholder ?? label}
              placeholderTextColor={theme.colors.textMuted}
              keyboardType={opts?.keyboard}
              secureTextEntry={name === 'password' ? secure : false}
              autoCapitalize={opts?.autoCapitalize ?? 'none'}
              value={value}
              onChangeText={onChange}
              onBlur={onBlur}
            />
            {name === 'password' && (
              <Pressable onPress={() => setSecure(p => !p)} hitSlop={8}>
                <Icon
                  name={secure ? 'eye-off' : 'eye'}
                  size={18}
                  color={theme.colors.textMuted}
                />
              </Pressable>
            )}
          </View>
        )}
      />
      {errors[name] && (
        <Text style={[styles.error, {color: theme.colors.error}]}>
          {errors[name]?.message}
        </Text>
      )}
    </View>
  );

  return (
    <KeyboardAvoidingView
      style={[styles.flex, {backgroundColor: theme.colors.background}]}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScrollView
        contentContainerStyle={styles.scroll}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}>
        <Pressable onPress={() => navigation.goBack()} style={styles.backBtn}>
          <Icon name="arrow-left" size={22} color={theme.colors.text} />
        </Pressable>

        <Text style={[styles.title, {color: theme.colors.text}]}>
          Create Account
        </Text>
        <Text style={[styles.subtitle, {color: theme.colors.textSecondary}]}>
          Join Vendora and start shopping
        </Text>

        <View style={styles.nameRow}>
          <View style={styles.halfField}>
            {renderField('firstName', 'First Name', 'user', {
              autoCapitalize: 'words',
            })}
          </View>
          <View style={styles.halfField}>
            {renderField('lastName', 'Last Name', 'user', {
              autoCapitalize: 'words',
            })}
          </View>
        </View>

        {renderField('email', 'Email', 'mail', {
          keyboard: 'email-address',
          placeholder: 'you@example.com',
        })}
        {renderField('phone', 'Phone', 'phone', {
          keyboard: 'phone-pad',
          placeholder: '+1 555 000 0000',
        })}
        {renderField('password', 'Password', 'lock', {
          placeholder: 'Min 6 characters',
        })}

        <Button
          onPress={handleSubmit(onSubmit)}
          style={[styles.submitBtn, {backgroundColor: theme.colors.primary}]}
          disabled={loading}>
          <Text style={styles.submitText}>
            {loading ? 'Creating account…' : 'Create Account'}
          </Text>
        </Button>

        <View style={styles.bottomRow}>
          <Text style={[styles.bottomText, {color: theme.colors.textSecondary}]}>
            Already have an account?
          </Text>
          <Pressable onPress={() => navigation.navigate('Login')}>
            <Text style={[styles.bottomLink, {color: theme.colors.primary}]}>
              {' '}
              Sign In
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
    paddingTop: 56,
    paddingBottom: spacing['3xl'],
  },
  backBtn: {marginBottom: spacing.xl},
  title: {
    fontSize: typography.size['2xl'],
    fontWeight: typography.weight.bold,
    marginBottom: spacing.xs,
  },
  subtitle: {
    fontSize: typography.size.md,
    marginBottom: spacing['2xl'],
  },
  nameRow: {flexDirection: 'row', gap: spacing.md},
  halfField: {flex: 1},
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
  error: {
    fontSize: typography.size.xs,
    marginTop: spacing.xs,
  },
  submitBtn: {
    height: 52,
    borderRadius: radii.md,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: spacing.sm,
    marginBottom: spacing['2xl'],
    ...shadows.sm,
  },
  submitText: {
    color: colors.neutral[0],
    fontSize: typography.size.lg,
    fontWeight: typography.weight.semibold,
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
