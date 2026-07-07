import React from 'react';
import { FlexWidget, TextWidget } from 'react-native-android-widget';

export interface WaterProgressWidgetProps {
  currentMl: number;
  goalMl: number;
}

function formatMl(amountMl: number): string {
  if (amountMl >= 1000) {
    const liters = amountMl / 1000;
    return `${Number.isInteger(liters) ? liters : liters.toFixed(1)}L`;
  }
  return `${Math.round(amountMl)}ml`;
}

/**
 * Home-screen widget showing today's hydration progress with a
 * one-tap quick-add button. Rendered by react-native-android-widget,
 * so only widget primitives (FlexWidget/TextWidget) may be used here.
 */
export function WaterProgressWidget({ currentMl, goalMl }: WaterProgressWidgetProps) {
  const safeGoal = goalMl > 0 ? goalMl : 1;
  const percentage = Math.min(100, Math.round((currentMl / safeGoal) * 100));
  const goalReached = percentage >= 100;

  return (
    <FlexWidget
      clickAction="OPEN_APP"
      style={{
        height: 'match_parent',
        width: 'match_parent',
        flexDirection: 'column',
        justifyContent: 'space-between',
        backgroundGradient: {
          from: '#0E7490',
          to: '#155E75',
          orientation: 'TOP_BOTTOM',
        },
        borderRadius: 24,
        padding: 16,
      }}
    >
      {/* Header row: title + percentage */}
      <FlexWidget
        style={{
          width: 'match_parent',
          flexDirection: 'row',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}
      >
        <TextWidget
          text="💧 Watery"
          style={{ fontSize: 14, fontWeight: 'bold', color: '#CFFAFE' }}
        />
        <TextWidget
          text={goalReached ? '🎉 100%' : `${percentage}%`}
          style={{ fontSize: 14, fontWeight: 'bold', color: '#FFFFFF' }}
        />
      </FlexWidget>

      {/* Current / goal amounts */}
      <FlexWidget
        style={{
          width: 'match_parent',
          flexDirection: 'row',
          alignItems: 'flex-end',
          marginTop: 8,
        }}
      >
        <TextWidget
          text={formatMl(currentMl)}
          style={{ fontSize: 28, fontWeight: 'bold', color: '#FFFFFF' }}
        />
        <TextWidget
          text={` / ${formatMl(safeGoal)}`}
          style={{ fontSize: 14, color: '#A5F3FC', marginBottom: 3 }}
        />
      </FlexWidget>

      {/* Progress bar */}
      <FlexWidget
        style={{
          width: 'match_parent',
          height: 10,
          flexDirection: 'row',
          backgroundColor: 'rgba(255, 255, 255, 0.25)',
          borderRadius: 5,
          marginTop: 10,
          overflow: 'hidden',
        }}
      >
        {percentage > 0 ? (
          <FlexWidget
            style={{
              flex: percentage,
              height: 'match_parent',
              backgroundColor: '#67E8F9',
              borderRadius: 5,
            }}
          />
        ) : null}
        {percentage < 100 ? (
          <FlexWidget style={{ flex: 100 - percentage, height: 'match_parent' }} />
        ) : null}
      </FlexWidget>

      {/* Quick-add button */}
      <FlexWidget
        clickAction="ADD_WATER"
        clickActionData={{ amountMl: 250 }}
        accessibilityLabel="Add 250 milliliters of water"
        style={{
          width: 'match_parent',
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: 'rgba(255, 255, 255, 0.2)',
          borderRadius: 16,
          paddingVertical: 8,
          marginTop: 12,
        }}
      >
        <TextWidget
          text="+ 250ml"
          style={{ fontSize: 16, fontWeight: 'bold', color: '#FFFFFF' }}
        />
      </FlexWidget>
    </FlexWidget>
  );
}
