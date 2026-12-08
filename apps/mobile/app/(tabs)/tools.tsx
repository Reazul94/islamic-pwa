import React, { useEffect, useState } from 'react';
import { ScrollView, View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { Magnetometer } from 'expo-sensors';
import * as Location from 'expo-location';
import { Ionicons } from '@expo/vector-icons';
import { calculateQiblaBearing, calculateDistanceToKaabaKm, calculateZakat } from '@islamic/core';

export default function ToolsTab() {
  const router = useRouter();
  const [coords, setCoords] = useState({ latitude: 23.8103, longitude: 90.4125, city: 'Dhaka (Default)' });
  const [heading, setHeading] = useState(0);
  const [sensorAvailable, setSensorAvailable] = useState(true);

  useEffect(() => {
    let sub: { remove: () => void } | null = null;
    Magnetometer.isAvailableAsync().then((available) => {
      setSensorAvailable(available);
      if (available) {
        Magnetometer.setUpdateInterval(100);
        sub = Magnetometer.addListener((data) => {
          // Portrait compass heading: atan2(y, x) adjusted by 90 deg
          let angle = Math.atan2(data.y, data.x) * (180 / Math.PI) - 90;
          angle = (angle + 360) % 360;
          setHeading((prev) => {
            const diff = ((angle - prev + 540) % 360) - 180;
            return Math.round((prev + diff * 0.25 + 360) % 360);
          });
        });
      }
    });
    return () => {
      sub?.remove();
    };
  }, []);

  const requestGps = async () => {
    try {
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') return;
      const loc = await Location.getCurrentPositionAsync({});
      setCoords({
        latitude: loc.coords.latitude,
        longitude: loc.coords.longitude,
        city: `GPS (${loc.coords.latitude.toFixed(2)}, ${loc.coords.longitude.toFixed(2)})`,
      });
    } catch {
      // Keep default coordinates
    }
  };

  const qiblaBearing = calculateQiblaBearing(coords.latitude, coords.longitude);
  const distanceKm = calculateDistanceToKaabaKm(coords.latitude, coords.longitude);
  const needleRotation = (qiblaBearing - heading + 360) % 360;
  const isAligned = needleRotation <= 6 || needleRotation >= 354;

  const sampleZakat = calculateZakat({ cash: 100000, silverPricePerGram: 150, nisabStandard: 'silver' });

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.heading}>Tools & Islamic Services</Text>

      {/* Visual Qibla Compass */}
      <View style={[styles.compassCard, isAligned && styles.compassCardAligned]}>
        <View style={styles.rowBetween}>
          <Text style={styles.badge}>VISUAL QIBLA COMPASS</Text>
          <TouchableOpacity onPress={requestGps} style={styles.gpsBtn}>
            <Text style={styles.gpsBtnText}>Use GPS</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.compassWrapper}>
          <View style={[styles.compassDial, isAligned && { borderColor: '#10b981' }]}>
            <Text style={[styles.cardinal, styles.cardinalN]}>N</Text>
            <Text style={[styles.cardinal, styles.cardinalE]}>E</Text>
            <Text style={[styles.cardinal, styles.cardinalS]}>S</Text>
            <Text style={[styles.cardinal, styles.cardinalW]}>W</Text>

            <View style={[styles.needleContainer, { transform: [{ rotate: `${needleRotation}deg` }] }]}>
              <View style={styles.needleTip} />
              <View style={styles.kaabaDot}>
                <Text style={styles.kaabaText}>🕋</Text>
              </View>
              <View style={styles.needleTail} />
            </View>

            <View style={styles.centerPin} />
          </View>
        </View>

        <Text style={styles.bigVal}>{qiblaBearing}°</Text>
        <Text style={styles.statusMsg}>
          {isAligned
            ? '✓ Facing Qibla Direction'
            : `Rotate device • Heading: ${heading}° • ${coords.city}`}
        </Text>
        <Text style={styles.desc}>
          Distance to Kaaba: {distanceKm.toLocaleString()} km
          {!sensorAvailable ? ' • Magnetometer unavailable' : ''}
        </Text>

        {/* Manual Calibration / Test Rotation Controls */}
        <View style={styles.calRow}>
          <TouchableOpacity
            onPress={() => setHeading((h) => (h - 15 + 360) % 360)}
            style={styles.calBtn}
          >
            <Text style={styles.calBtnText}>-15°</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={() => setHeading(Math.round(qiblaBearing))} style={styles.calBtn}>
            <Text style={styles.calBtnText}>Align</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={() => setHeading((h) => (h + 15) % 360)} style={styles.calBtn}>
            <Text style={styles.calBtnText}>+15°</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Interactive Tool Links */}
      <TouchableOpacity onPress={() => router.push('/zakat' as any)} style={styles.card}>
        <View style={styles.rowBetween}>
          <Text style={styles.badge}>ZAKAT CALCULATOR</Text>
          <Ionicons name="chevron-forward" size={18} color="#059669" />
        </View>
        <Text style={styles.title}>2.5% Nisab Calculator</Text>
        <Text style={styles.descLeft}>
          Tap to open • Silver Nisab: ৳ {sampleZakat.nisabThreshold.toLocaleString()}
        </Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={() => router.push('/ramadan' as any)} style={styles.card}>
        <View style={styles.rowBetween}>
          <Text style={styles.badge}>RAMADAN MANAGER</Text>
          <Ionicons name="chevron-forward" size={18} color="#059669" />
        </View>
        <Text style={styles.title}>Suhoor, Iftar & 30-Day Tracker</Text>
        <Text style={styles.descLeft}>Tap to open offline fasting tracker & prayer times</Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={() => router.push('/hajj' as any)} style={styles.card}>
        <View style={styles.rowBetween}>
          <Text style={styles.badge}>HAJJ & UMRAH GUIDE</Text>
          <Ionicons name="chevron-forward" size={18} color="#059669" />
        </View>
        <Text style={styles.title}>Step-by-Step Pilgrimage Checklist</Text>
        <Text style={styles.descLeft}>Tap to open Talbiyah & interactive steps</Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={() => router.push('/calendar' as any)} style={styles.card}>
        <View style={styles.rowBetween}>
          <Text style={styles.badge}>ISLAMIC CALENDAR</Text>
          <Ionicons name="chevron-forward" size={18} color="#059669" />
        </View>
        <Text style={styles.title}>Hijri, Bengali & Important Days</Text>
        <Text style={styles.descLeft}>Tap to view moon-sighting adjustments & events</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f1f5f9' },
  content: { padding: 16, gap: 14, paddingBottom: 32 },
  heading: { fontSize: 20, fontWeight: '800', color: '#0f172a' },
  rowBetween: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', width: '100%' },
  gpsBtn: { backgroundColor: '#ecfdf5', paddingHorizontal: 10, paddingVertical: 5, borderRadius: 10 },
  gpsBtnText: { fontSize: 11, fontWeight: '800', color: '#059669' },
  compassCard: {
    backgroundColor: '#ffffff',
    borderRadius: 24,
    padding: 18,
    borderWidth: 2,
    borderColor: '#e2e8f0',
    alignItems: 'center',
    gap: 8,
  },
  compassCardAligned: { borderColor: '#10b981', backgroundColor: '#f0fdf4' },
  compassWrapper: { marginVertical: 10, alignItems: 'center', justifyContent: 'center' },
  compassDial: {
    width: 210,
    height: 210,
    borderRadius: 105,
    borderWidth: 4,
    borderColor: '#cbd5e1',
    backgroundColor: '#f8fafc',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  cardinal: { position: 'absolute', fontSize: 12, fontWeight: '900', color: '#64748b' },
  cardinalN: { top: 8, color: '#dc2626' },
  cardinalS: { bottom: 8 },
  cardinalE: { right: 10 },
  cardinalW: { left: 10 },
  needleContainer: {
    position: 'absolute',
    width: 24,
    height: 164,
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  needleTip: {
    width: 0,
    height: 0,
    borderLeftWidth: 9,
    borderRightWidth: 9,
    borderBottomWidth: 64,
    borderLeftColor: 'transparent',
    borderRightColor: 'transparent',
    borderBottomColor: '#059669',
  },
  kaabaDot: { position: 'absolute', top: 20 },
  kaabaText: { fontSize: 14 },
  needleTail: { width: 4, height: 64, backgroundColor: '#94a3b8', borderRadius: 2 },
  centerPin: { width: 14, height: 14, borderRadius: 7, backgroundColor: '#065f46', borderWidth: 2, borderColor: '#ffffff' },
  badge: { fontSize: 10, fontWeight: '800', color: '#059669', letterSpacing: 0.8 },
  bigVal: { fontSize: 28, fontWeight: '900', color: '#065f46' },
  statusMsg: { fontSize: 12, fontWeight: '700', color: '#059669', textAlign: 'center' },
  calRow: { flexDirection: 'row', gap: 8, marginTop: 4 },
  calBtn: { paddingHorizontal: 12, paddingVertical: 6, borderRadius: 10, backgroundColor: '#f1f5f9', borderWidth: 1, borderColor: '#cbd5e1' },
  calBtnText: { fontSize: 11, fontWeight: '800', color: '#334155' },
  card: { backgroundColor: '#ffffff', borderRadius: 22, padding: 18, borderWidth: 1, borderColor: '#e2e8f0', gap: 6 },
  title: { fontSize: 16, fontWeight: '800', color: '#0f172a' },
  desc: { fontSize: 12, color: '#64748b', textAlign: 'center', lineHeight: 18 },
  descLeft: { fontSize: 12, color: '#64748b', lineHeight: 18 },
});
