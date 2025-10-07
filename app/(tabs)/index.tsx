// App.js
// React Native (Expo) Compass app using the Magnetometer from expo-sensors
// Style inspirado en Hollow Knight: paleta oscura, detalles mínimos y 'mística'

import React, { useEffect, useRef, useState } from 'react';
import { Animated, Easing, Platform, SafeAreaView, StatusBar, StyleSheet, Text, View } from 'react-native';
import { Magnetometer } from 'expo-sensors';


export default function App() {
  const [subscription, setSubscription] = useState<{ remove: () => void } | null>(null);
  const [raw, setRaw] = useState({ x: 0, y: 0, z: 0 });
  const [heading, setHeading] = useState(0); // degrees
  const anim = useRef(new Animated.Value(0)).current; // animated angle in degrees
  const last = useRef(0);

  // Low-pass filter to smooth jitter (alpha between 0..1)
  const alpha = 0.15;
  const filtered = useRef({ x: 0, y: 0, z: 0 }).current;

  useEffect(() => {
    // subscribe to magnetometer
    Magnetometer.setUpdateInterval(100); // ms
    const sub = Magnetometer.addListener((data) => {
      // smooth
      filtered.x = filtered.x + (data.x - filtered.x) * alpha;
      filtered.y = filtered.y + (data.y - filtered.y) * alpha;
      filtered.z = filtered.z + (data.z - filtered.z) * alpha;
      setRaw({ ...filtered });


      let angleRad = Math.atan2(filtered.y, filtered.x);
      let angleDeg = (angleRad * 180) / Math.PI;
      let headingDeg = (angleDeg + 360) % 360;
      setHeading(headingDeg);

      animateTo(-headingDeg);
    });
    setSubscription(sub);

    return () => {
      if (subscription) subscription.remove();
      if (sub) sub.remove();
      setSubscription(null);
    };
  }, []);

  function animateTo(targetDeg: number) {
    const current = last.current;
    let delta = targetDeg - current;
    delta = ((delta + 180) % 360) - 180;
    const newTarget = current + delta;
    last.current = newTarget;

    Animated.timing(anim, {
      toValue: newTarget,
      duration: 180,
      easing: Easing.out(Easing.ease),
      useNativeDriver: true,
    }).start();
  }

  const rotate = anim.interpolate({
    inputRange: [-360, 360],
    outputRange: ['-360deg', '360deg'],
  });

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" />
      <View style={styles.header}>
        <Text style={styles.title}>Brújula</Text>
      </View>

      <View style={styles.compassWrap}>
        <View style={styles.compassBase}>
          {/* Decorative rings */}
          <View style={styles.ringLarge} />
          <View style={styles.ringSmall} />

          {/* Needle (animated) */}
          <Animated.View
            style={[
              styles.needleContainer,
              { transform: [{ rotate: rotate }] },
            ]}
          >
            <View style={styles.needleStem} />
            <View style={styles.needleHead} />
          </Animated.View>

          {/* Center ornament */}
          <View style={styles.centerDot} />
        </View>
        {/* Puntos cardinales */}
<View style={styles.cardinalPoints}>
  <Text style={[styles.cardinal, { top: 15 }]}>N</Text>
  <Text style={[styles.cardinal, { bottom: 15 }]}>S</Text>
  <Text style={[styles.cardinal, { left: 15 }]}>W</Text>
  <Text style={[styles.cardinal, { right: 15 }]}>E</Text>
</View>

      </View>

      <View style={styles.info}>
        <Text style={styles.headingText}>Heading: {Math.round(heading)}°</Text>
        <Text style={styles.rawText}>Mag: x   {raw.x.toFixed(2)} · y {raw.y.toFixed(2)} · z {raw.z.toFixed(2)}</Text>
        <Text style={styles.hint}>Sostén el teléfono plano para la mejor lectura. Algunos emuladores no exponen el sensor.</Text>
      </View>

      <View style={styles.footer}>
        <Text style={styles.credit}></Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#081018', // very dark blue/black
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  header: { marginTop: 16, alignItems: 'center' },
  title: {
    color: '#F6F0FF',
    fontSize: 36,
    fontWeight: '700',
    letterSpacing: 1,
  },
  subtitle: { color: '#A9A3B2', fontSize: 12, marginTop: 4 },

  compassWrap: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  compassBase: {
    width: 300,
    height: 300,
    borderRadius: 300 / 2,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
    backgroundColor: '#061018',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.6,
    shadowRadius: 20,
    elevation: 12,
  },
  ringLarge: {
    position: 'absolute',
    width: 260,
    height: 260,
    borderRadius: 260 / 2,
    borderWidth: 2,
    borderColor: 'rgba(166,162,180,0.06)',
  },
  ringSmall: {
    position: 'absolute',
    width: 160,
    height: 160,
    borderRadius: 160 / 2,
    borderWidth: 1.2,
    borderColor: 'rgba(223,217,233,0.04)',
    transform: [{ scale: 0.98 }],
  },
  needleContainer: {
    position: 'absolute',
    width: '100%',
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  needleStem: {
    width: 6,
    height: 120,
    backgroundColor: '#CFC7FF',
    borderRadius: 3,
    opacity: 0.95,
    transform: [{ translateY: -30 }],
  },
  needleHead: {
    width: 0,
    height: 0,
    borderLeftWidth: 12,
    borderRightWidth: 12,
    borderBottomWidth: 28,
    borderLeftColor: 'transparent',
    borderRightColor: 'transparent',
    borderBottomColor: '#EDE6FF',
    transform: [{ translateY: -66 }],
  },
  centerDot: {
    position: 'absolute',
    width: 14,
    height: 14,
    borderRadius: 8,
    backgroundColor: '#0b0b12',
    borderWidth: 2,
    borderColor: '#DCD6FF',
    shadowColor: '#DCD6FF',
    shadowOpacity: 0.06,
    elevation: 6,
  },
  cardinalPoints: {
  position: 'absolute',
  width: '100%',
  height: '100%',
  justifyContent: 'center',
  alignItems: 'center',
},
cardinal: {
  position: 'absolute',
  color: '#e0e0e0',
  fontSize: 24,
  fontWeight: 'bold',
  textShadowColor: '#000',
  textShadowOffset: { width: 1, height: 1 },
  textShadowRadius: 2,
},


  info: { width: '100%', paddingVertical: 12, alignItems: 'center' },
  headingText: { color: '#F3EFFF', fontSize: 20, fontWeight: '600' },
  rawText: { color: '#9F9AB0', fontSize: 12, marginTop: 6 },
  hint: { color: '#77707F', fontSize: 11, marginTop: 6, textAlign: 'center' },

  footer: { paddingBottom: 18 },
  credit: { color: '#5E5A68', fontSize: 11 },
});
