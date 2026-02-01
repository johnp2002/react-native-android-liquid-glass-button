import React from 'react'
import { StyleSheet } from 'react-native'
import Animated, { useSharedValue, useAnimatedStyle, withSpring, interpolateColor, withDelay, runOnJS } from 'react-native-reanimated'
import { Gesture, GestureDetector } from 'react-native-gesture-handler'

import { LiquidGlassView } from './LiquidGlassView'

interface ButtonProps {
  refraction?: number;
  magnification?: number;
  offsetX?: number;
  offsetY?: number;
  color?: string;
  onPressChange?: (pressed: boolean) => void;
}

const Button = ({
  refraction = 0.25,
  magnification = 0.8,
  offsetX = 80,
  offsetY = 0,
  color = '#37cf18',
  onPressChange,
}: ButtonProps) => {
  const translateX = useSharedValue(0)
  const context = useSharedValue(0)
  const isActive = useSharedValue(0)

  const pan = Gesture.Pan()
    .onStart(() => {
      context.value = translateX.value
      isActive.value = withSpring(1)
      if (onPressChange) {
        runOnJS(onPressChange)(true)
      }
    })
    .onUpdate((event) => {
      let newValue = context.value + event.translationX
      if (newValue < 0) newValue = 0
      if (newValue > 30) newValue = 30
      translateX.value = newValue
    })
    .onEnd(() => {
      isActive.value = withSpring(0)
      if (onPressChange) {
        runOnJS(onPressChange)(false)
      }
      if (translateX.value > 15) {
        translateX.value = withSpring(30)
      } else {
        translateX.value = withSpring(0)
      }
    })

  const tap = Gesture.Tap()
    .onBegin(() => {
      isActive.value = withSpring(1)
      if (onPressChange) {
        runOnJS(onPressChange)(true)
      }
    })
    .onEnd(() => {
      const targetX = translateX.value > 15 ? 0 : 30
      // Pop immediately
      isActive.value = withSpring(1)
      
      // Slide with slight delay to allow pop to start first
      translateX.value = withDelay(50, withSpring(targetX, {}, (finished) => {
        if (finished) {
          isActive.value = withSpring(0)
          if (onPressChange) {
            runOnJS(onPressChange)(false)
          }
        }
      }))
    })

  const animatedThumbStyle = useAnimatedStyle(() => {
    // Animate layout props instead of scale to fix sampling
    const currentScale = 0.99 + isActive.value * 0.8
    const width = 60 * currentScale
    const height = 30 * currentScale
    const top = 5 - (height - 30) / 2
    const left = 5 - (width - 60) / 2

    return {
      width,
      height,
      top,
      left,
      transform: [
        { translateX: translateX.value }
      ]
    }
  })

  const rGlassStyle = useAnimatedStyle(() => {
    return {
      opacity: isActive.value,
    }
  })

  const rSolidStyle = useAnimatedStyle(() => {
    return {
      opacity: 1 - isActive.value,
      backgroundColor: '#FFFFFF',
      borderRadius: 50,
      ...StyleSheet.absoluteFillObject,
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.2,
      shadowRadius: 5,
      elevation: 4,
    }
  })

  const animatedTrackStyle = useAnimatedStyle(() => {
    const backgroundColor = interpolateColor(
      translateX.value,
      [0, 30],
      ['#9e9e9e89', color]
    )
    return {
      backgroundColor,
    }
  })

  const gesture = Gesture.Exclusive(pan, tap)

  return (
    <GestureDetector gesture={gesture}>
      <Animated.View style={[styles.track, animatedTrackStyle]}>
        <Animated.View style={[styles.thumb, animatedThumbStyle]}>
          <Animated.View style={rSolidStyle} />
          <Animated.View style={[styles.flex1, rGlassStyle]}>
            <LiquidGlassView 
              style={styles.flex1} 
              refraction={refraction}
              magnification={magnification} // Scale down background sample (zoom in)
              offsetX={offsetX}
              offsetY={offsetY}
            />
          </Animated.View>
        </Animated.View>
      </Animated.View>
    </GestureDetector>
  )
}

const styles = StyleSheet.create({
  track: {
    margin: 20,
    width: 100,
    height: 40,
    borderRadius: 50,
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'visible', // Ensure thumb can overflow
    zIndex: 1,
  },
  thumb: {
    width: 60,
    height: 30,
    // backgroundColor: 'white', // Handled by rSolidStyle
    borderRadius: 50,
    position: 'absolute',
    left: 5,
    top: 5,
    // Shadows moved to rSolidStyle to avoid doubling up or misconduct during opacity change
  },
  flex1: {
    flex: 1,
  },
})

export default Button
