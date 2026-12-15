import { Ionicons } from '@expo/vector-icons';
import { useMemo, useState } from 'react';
import {
  Image,
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from 'react-native';
import { countryFlags, theme as defaultTheme } from '../theme';
import { PrideAccent } from './PrideAccent';

const unchangedLabel = (value) => value;

function SelectionSymbol({ image, badge, icon, style, compact = false, reserve = false }) {
  if (image) return (
    <View style={[style, styles.symbolFrame]} accessible={false}>
      <Image source={image} style={styles.symbolImage} resizeMode="stretch" accessible={false} />
    </View>
  );
  if (icon) return (
    <View style={[style, styles.symbolFrame, styles.badge]} accessible={false}>
      <Ionicons name={icon} size={compact ? 12 : 16} color="#202A2E" />
    </View>
  );
  if (!badge) return reserve ? <View style={style} accessible={false} /> : null;
  return (
    <View style={[style, styles.symbolFrame, styles.badge]} accessible={false}>
      <Text style={[styles.badgeText, compact && styles.compactBadgeText]}>{badge}</Text>
    </View>
  );
}

export function SelectionField({
  label,
  value,
  options,
  onSelect,
  disabled = false,
  loading = false,
  theme = defaultTheme,
  compact = false,
  clearOptionLabel,
  showClearOptionLabel = true,
  getOptionLabel = unchangedLabel,
  getOptionShortLabel,
  getOptionImage,
  getOptionBadge,
  optionIcon,
}) {
  const [visible, setVisible] = useState(false);
  const [availableWidth, setAvailableWidth] = useState(0);
  const [fullLabelSize, setFullLabelSize] = useState({ key: '', width: 0 });
  const { fontScale, width } = useWindowDimensions();
  const displayValue = value ? getOptionLabel(value) : showClearOptionLabel ? clearOptionLabel : '';
  const measureKey = `${displayValue}:${fontScale}`;
  const shortValue = value && getOptionShortLabel?.(value);
  const visibleValue = shortValue && (!availableWidth || fullLabelSize.key !== measureKey || fullLabelSize.width > availableWidth)
    ? shortValue : displayValue;
  const selectionBorder = theme.selectionBorder ?? theme.border;
  const selectionAccent = theme.brand ?? theme.greenLight;
  const optionSurface = theme.primaryButton ?? theme.surfaceAlt;
  const selectedSurface = theme.secondaryButton ?? theme.selectionSurface ?? theme.surfaceAlt;
  const optionColor = theme.primaryButton ? '#FFFFFF' : theme.text;
  const getImage = (option) => getOptionImage?.(option)
    ?? (label === 'Country' ? countryFlags[option] : undefined);
  const sortedOptions = useMemo(
    () => [...options].sort((a, b) => getOptionLabel(a).localeCompare(getOptionLabel(b))),
    [options, getOptionLabel]
  );

  return (
    <>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={`${label}: ${displayValue || 'Not selected'}`}
        disabled={disabled}
        onPress={() => setVisible(true)}
        style={({ pressed }) => [
          styles.field,
          compact && styles.compactField,
          {
            backgroundColor: theme.selectionSurface ?? theme.surface,
            borderColor: selectionBorder,
          },
          disabled && [
            styles.disabled,
            {
              backgroundColor: theme.disabledSurface ?? theme.surfaceAlt,
              borderColor: theme.border,
              opacity: theme.disabledOpacity ?? 0.7,
            },
          ],
          pressed && !disabled && [styles.pressed, { borderColor: theme.green }],
        ]}
      >
        <PrideAccent
          theme={theme}
          backgroundColor={disabled ? theme.disabledSurface ?? theme.surfaceAlt : theme.selectionSurface ?? theme.surface}
          borderRadius={12}
          muted={disabled}
        />
        {compact ? (
          <View style={styles.compactRow}>
            <Text style={[styles.compactLabel, { color: theme.greenLight }]} numberOfLines={1}>
              {getOptionShortLabel && width < 360 ? 'Region' : label}
            </Text>
            {(Boolean(displayValue) || loading) && (
              <View style={[styles.compactValueRow, width < 360 && styles.narrowCompactValueRow]}>
                <SelectionSymbol image={getImage(value)} badge={getOptionBadge?.(value)} icon={value ? optionIcon : undefined} style={styles.compactFlag} compact reserve />
                <Text onLayout={({ nativeEvent }) => setAvailableWidth(nativeEvent.layout.width)}
                  style={[styles.compactValue, { color: theme.selectionColor ?? theme.text }]} numberOfLines={1}>
                  {loading ? 'Loading...' : visibleValue}
                </Text>
                {Boolean(shortValue) && <View style={styles.measureContainer} pointerEvents="none" aria-hidden accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
                  <Text key={measureKey} style={styles.measureText} numberOfLines={1} onLayout={({ nativeEvent }) => {
                    const measured = nativeEvent.layout.width;
                    setFullLabelSize((current) => current.key === measureKey && current.width === measured ? current : { key: measureKey, width: measured });
                  }}>{displayValue}</Text>
                </View>}
              </View>
            )}
          </View>
        ) : (
          <View>
            <Text style={[styles.label, { color: theme.greenLight }]}>{label}</Text>
            {(Boolean(displayValue) || loading) && (
              <View style={styles.valueRow}>
                <SelectionSymbol image={getImage(value)} badge={getOptionBadge?.(value)} icon={value ? optionIcon : undefined} style={styles.flag} />
                <Text
                  style={[styles.value, { color: theme.selectionColor ?? theme.text }]}
                  numberOfLines={1}
                >
                  {loading ? 'Loading...' : displayValue}
                </Text>
              </View>
            )}
          </View>
        )}
        <Ionicons
          name="chevron-down"
          size={20}
          color={theme.selectionColor ?? theme.textMuted}
        />
      </Pressable>

      <Modal
        animationType="slide"
        transparent
        visible={visible}
        onRequestClose={() => setVisible(false)}
      >
        <Pressable style={styles.backdrop} onPress={() => setVisible(false)}>
          <Pressable
            style={[styles.sheet, { backgroundColor: theme.surface, borderColor: selectionBorder }]}
            onPress={(event) => event.stopPropagation()}
          >
            <View style={[styles.sheetHandle, { backgroundColor: selectionBorder }]} />
            <Text style={[styles.sheetTitle, { color: theme.brand ?? theme.text }]}>{label}</Text>
            <ScrollView
              style={styles.optionList}
              showsVerticalScrollIndicator={false}
            >
              {typeof clearOptionLabel === 'string' && (
                <Pressable
                  accessibilityRole="button"
                  accessibilityLabel={clearOptionLabel || 'Clear selection'}
                  accessibilityState={{ selected: !value }}
                  onPress={() => {
                    onSelect('');
                    setVisible(false);
                  }}
                  style={({ pressed }) => [
                    styles.option,
                    { backgroundColor: theme.surfaceAlt, borderColor: selectionBorder },
                    Boolean(clearOptionLabel) && !value && [styles.selectedOption, { borderColor: selectionAccent }],
                    pressed && styles.optionPressed,
                  ]}
                >
                  {Boolean(clearOptionLabel) && (
                    <Text style={[styles.optionText, { color: theme.text }]}>{clearOptionLabel}</Text>
                  )}
                  {Boolean(clearOptionLabel) && !value && (
                    <Ionicons name="checkmark-circle" size={20} color={theme.greenLight} />
                  )}
                </Pressable>
              )}
              {sortedOptions.map((option) => (
                <Pressable
                  key={option}
                  accessibilityRole="button"
                  accessibilityLabel={getOptionLabel(option)}
                  accessibilityState={{ selected: option === value }}
                  onPress={() => {
                    onSelect(option);
                    setVisible(false);
                  }}
                  style={({ pressed }) => [
                    styles.option,
                    { backgroundColor: optionSurface, borderColor: theme.primaryButton ?? selectionBorder },
                    option === value && [
                      styles.selectedOption,
                      { backgroundColor: selectedSurface, borderColor: optionColor },
                    ],
                    pressed && styles.optionPressed,
                  ]}
                >
                  <PrideAccent theme={theme} backgroundColor={option === value ? selectedSurface : optionSurface} borderRadius={10} />
                  <View style={styles.optionLabel}>
                    <SelectionSymbol image={getImage(option)} badge={getOptionBadge?.(option)} icon={optionIcon} style={styles.optionFlag} />
                    <Text
                      style={[
                        styles.optionText,
                        { color: optionColor },
                        option === value && styles.selectedText,
                      ]}
                    >
                      {getOptionLabel(option)}
                    </Text>
                  </View>
                  {option === value && (
                    <Ionicons name="checkmark-circle" size={20} color={optionColor} />
                  )}
                </Pressable>
              ))}
            </ScrollView>
          </Pressable>
        </Pressable>
      </Modal>
    </>
  );
}

const styles = StyleSheet.create({
  field: {
    minHeight: 68,
    borderWidth: 1,
    borderColor: defaultTheme.border,
    borderRadius: 10,
    backgroundColor: defaultTheme.surface,
    paddingHorizontal: 14,
    paddingVertical: 9,
    marginBottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  compactField: { minHeight: 44, paddingVertical: 6, marginBottom: 1 },
  compactRow: { flex: 1, flexDirection: 'row', alignItems: 'center', gap: 8, marginRight: 8 },
  compactLabel: { fontSize: 12, fontWeight: '700', flex: 1, minWidth: 0 },
  compactValueRow: { width: '35%', flexShrink: 0, flexDirection: 'row', alignItems: 'center', minWidth: 0, overflow: 'hidden' },
  narrowCompactValueRow: { width: '44%' },
  compactValue: { fontSize: 14, flex: 1, minWidth: 0 },
  measureContainer: { position: 'absolute', top: 0, left: 0, width: 10000, opacity: 0 },
  measureText: { fontSize: 14, alignSelf: 'flex-start' },
  compactFlag: { width: 22, height: 16, marginRight: 6 },
  symbolFrame: { backgroundColor: '#FFFFFF', borderColor: '#53676A', borderWidth: 1, borderRadius: 3, padding: 1 },
  symbolImage: { width: '100%', height: '100%' },
  badge: { alignItems: 'center', justifyContent: 'center' },
  badgeText: { fontSize: 10, fontWeight: '700', color: '#202A2E' },
  compactBadgeText: { fontSize: 8 },
  disabled: {
    opacity: 0.7,
  },
  pressed: {
    borderColor: defaultTheme.green,
  },
  label: {
    color: defaultTheme.greenLight,
    fontSize: 12,
    fontWeight: '700',
    marginBottom: 3,
  },
  value: {
    color: defaultTheme.text,
    fontSize: 16,
  },
  valueRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  flag: {
    width: 31,
    height: 22,
    marginRight: 8,
    borderRadius: 3,
  },
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(8, 10, 12, 0.72)',
    justifyContent: 'flex-end',
  },
  sheet: {
    maxHeight: '72%',
    width: '100%',
    maxWidth: 520,
    alignSelf: 'center',
    backgroundColor: defaultTheme.surface,
    borderTopLeftRadius: 22,
    borderTopRightRadius: 22,
    borderWidth: 1,
    borderBottomWidth: 0,
    borderColor: defaultTheme.border,
    paddingHorizontal: 18,
    paddingBottom: 24,
  },
  sheetHandle: {
    alignSelf: 'center',
    width: 48,
    height: 5,
    borderRadius: 3,
    backgroundColor: defaultTheme.border,
    marginTop: 10,
    marginBottom: 10,
  },
  sheetTitle: {
    fontSize: 20,
    fontWeight: '800',
    color: defaultTheme.text,
    marginBottom: 10,
  },
  optionList: {
    flexGrow: 0,
  },
  option: {
    minHeight: 52,
    borderWidth: 1,
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 12,
    marginBottom: 8,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  selectedOption: {
    borderWidth: 2,
  },
  optionPressed: {
    opacity: 0.85,
  },
  optionText: {
    color: defaultTheme.text,
    fontSize: 16,
    fontWeight: '600',
    flexShrink: 1,
  },
  optionLabel: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
  },
  optionFlag: {
    width: 35.5,
    height: 25,
    marginRight: 10,
    borderRadius: 3,
  },
  selectedText: {
    fontWeight: '700',
  },
});
