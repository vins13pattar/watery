import * as React from 'react';
import { View, Text, ScrollView } from 'react-native';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Platform } from 'react-native';
// @ts-ignore - Picker may not have types
import { Picker } from '@react-native-picker/picker';
import type { ActivityLevel, ClimateType } from '@/lib/db/models/User';
import { cn } from '@/lib/utils';
import { isValidWeight, isValidHeight, isValidAge } from '@/lib/utils/validators';
import { config } from '@/constants/config';

export interface UserAttributesFormProps {
  initialValues?: {
    weight?: number;
    height?: number;
    age?: number;
    activityLevel?: ActivityLevel;
    climate?: ClimateType;
  };
  onSubmit: (values: {
    weight: number;
    height: number;
    age: number;
    activityLevel: ActivityLevel;
    climate: ClimateType;
  }) => Promise<void>;
  loading?: boolean;
  className?: string;
}

export function UserAttributesForm({
  initialValues,
  onSubmit,
  loading = false,
  className,
}: UserAttributesFormProps) {
  const [weight, setWeight] = React.useState(initialValues?.weight?.toString() || config.defaultWeight.toString());
  const [height, setHeight] = React.useState(initialValues?.height?.toString() || config.defaultHeight.toString());
  const [age, setAge] = React.useState(initialValues?.age?.toString() || config.defaultAge.toString());
  const [activityLevel, setActivityLevel] = React.useState<ActivityLevel>(
    initialValues?.activityLevel || config.defaultActivityLevel
  );
  const [climate, setClimate] = React.useState<ClimateType>(
    initialValues?.climate || config.defaultClimate
  );
  const [errors, setErrors] = React.useState<Record<string, string>>({});

  const validate = () => {
    const newErrors: Record<string, string> = {};

    const weightNum = parseFloat(weight);
    if (isNaN(weightNum) || !isValidWeight(weightNum)) {
      newErrors.weight = 'Weight must be between 20 and 300 kg';
    }

    const heightNum = parseFloat(height);
    if (isNaN(heightNum) || !isValidHeight(heightNum)) {
      newErrors.height = 'Height must be between 100 and 250 cm';
    }

    const ageNum = parseFloat(age);
    if (isNaN(ageNum) || !isValidAge(ageNum)) {
      newErrors.age = 'Age must be between 1 and 120 years';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async () => {
    if (!validate()) return;

    await onSubmit({
      weight: parseFloat(weight),
      height: parseFloat(height),
      age: parseFloat(age),
      activityLevel,
      climate,
    });
  };

  return (
    <ScrollView className={cn('flex-1', className)} showsVerticalScrollIndicator={false}>
      <Card>
        <CardHeader>
          <CardTitle>Physical Attributes</CardTitle>
          <CardDescription>
            Help us calculate your personalized daily water goal
          </CardDescription>
        </CardHeader>
        <CardContent className="gap-4">
          <Input
            label="Weight (kg)"
            value={weight}
            onChangeText={setWeight}
            keyboardType="numeric"
            error={errors.weight}
            placeholder="70"
          />

          <Input
            label="Height (cm)"
            value={height}
            onChangeText={setHeight}
            keyboardType="numeric"
            error={errors.height}
            placeholder="170"
          />

          <Input
            label="Age (years)"
            value={age}
            onChangeText={setAge}
            keyboardType="numeric"
            error={errors.age}
            placeholder="30"
          />

          <View>
            <Text className="mb-2 text-sm font-medium text-gray-700 dark:text-gray-300">
              Activity Level
            </Text>
            <View className="overflow-hidden rounded-lg border border-gray-300 bg-white dark:border-gray-700 dark:bg-gray-800">
              <Picker
                selectedValue={activityLevel}
                onValueChange={(value) => setActivityLevel(value)}
                style={{ color: '#111827' }}
              >
                <Picker.Item label="Sedentary (little or no exercise)" value="sedentary" />
                <Picker.Item
                  label="Moderate (exercise 3-5 days/week)"
                  value="moderate"
                />
                <Picker.Item label="Active (exercise 6-7 days/week)" value="active" />
              </Picker>
            </View>
          </View>

          <View>
            <Text className="mb-2 text-sm font-medium text-gray-700 dark:text-gray-300">
              Climate
            </Text>
            <View className="overflow-hidden rounded-lg border border-gray-300 bg-white dark:border-gray-700 dark:bg-gray-800">
              <Picker
                selectedValue={climate}
                onValueChange={(value) => setClimate(value)}
                style={{ color: '#111827' }}
              >
                <Picker.Item label="Temperate (normal)" value="temperate" />
                <Picker.Item label="Hot (25-35°C)" value="hot" />
                <Picker.Item label="Very Hot (35°C+)" value="very_hot" />
              </Picker>
            </View>
          </View>

          <Button onPress={handleSubmit} disabled={loading} className="mt-4">
            {loading ? 'Saving...' : 'Save Profile'}
          </Button>
        </CardContent>
      </Card>
    </ScrollView>
  );
}

