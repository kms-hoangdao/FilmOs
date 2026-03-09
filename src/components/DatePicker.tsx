import DateTimePicker, {
  DateTimePickerEvent
} from "@react-native-community/datetimepicker";
import React, { useEffect, useState } from "react";
import {
  Modal,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  View
} from "react-native";
import {
  BORDER_RADIUS,
  BORDER_WIDTH,
  FONT_SIZE,
  FONT_WEIGHT,
  SPACING,
  useTheme
} from "../core/theme";

// Calendar icon SVG as text component
const CalendarIcon = ({ color }: { color: string }) => (
  <Text style={{ fontSize: 20, color }}>📅</Text>
);

interface DatePickerProps {
  label?: string;
  placeholder?: string;
  value: string;
  onChange: (date: string) => void;
  error?: string;
  style?: any;
}

export const DatePicker: React.FC<DatePickerProps> = ({
  label,
  placeholder,
  value,
  onChange,
  error,
  style
}) => {
  const { theme } = useTheme();
  const [showPicker, setShowPicker] = useState(false);
  const [selectedDate, setSelectedDate] = useState<Date>(
    value ? new Date(value) : new Date()
  );

  // Set current date as default when component mounts with no value
  useEffect(() => {
    if (!value) {
      const currentDate = new Date().toISOString().split("T")[0];
      onChange(currentDate);
    }
  }, []);

  // Sync selectedDate with value prop
  useEffect(() => {
    if (value) {
      setSelectedDate(new Date(value));
    }
  }, [value]);

  const handleDateChange = (
    event: DateTimePickerEvent,
    date?: Date | undefined
  ) => {
    if (Platform.OS === "android") {
      setShowPicker(false);
    }

    if (event.type === "set" && date) {
      setSelectedDate(date);
      // Format date as YYYY-MM-DD
      const formattedDate = date.toISOString().split("T")[0];
      onChange(formattedDate);
    } else if (event.type === "dismissed") {
      setShowPicker(false);
    }
  };

  const handlePress = () => {
    setShowPicker(true);
  };

  const handleIOSConfirm = () => {
    const formattedDate = selectedDate.toISOString().split("T")[0];
    onChange(formattedDate);
    setShowPicker(false);
  };

  const handleIOSCancel = () => {
    setShowPicker(false);
  };

  const formatDate = (dateString: string): string => {
    if (!dateString) return "";
    const date = new Date(dateString);
    const options: Intl.DateTimeFormatOptions = {
      year: "numeric",
      month: "long",
      day: "numeric"
    };
    return date.toLocaleDateString(undefined, options);
  };

  const displayValue = value ? formatDate(value) : placeholder || "Select date";

  return (
    <View style={[styles.container, style]}>
      {label && !style && (
        <Text style={[styles.label, { color: theme.colors.text }]}>
          {label}
        </Text>
      )}
      <Pressable
        onPress={handlePress}
        style={({ pressed }) => [
          styles.input,
          {
            backgroundColor: theme.colors.inputBackground,
            borderColor: error ? theme.colors.error : theme.colors.border,
            opacity: pressed ? 0.7 : 1
          },
          style && { flex: 1 }
        ]}
      >
        <Text
          style={[
            styles.inputText,
            {
              color: value ? theme.colors.text : theme.colors.placeholder
            }
          ]}
        >
          {displayValue}
        </Text>
      </Pressable>
      {error && (
        <Text style={[styles.error, { color: theme.colors.error }]}>
          {error}
        </Text>
      )}

      {Platform.OS === "ios" ? (
        <Modal
          visible={showPicker}
          transparent
          animationType="slide"
          onRequestClose={handleIOSCancel}
        >
          <Pressable style={styles.modalOverlay} onPress={handleIOSCancel}>
            <View
              style={[
                styles.modalContent,
                { backgroundColor: theme.colors.surface }
              ]}
              onStartShouldSetResponder={() => true}
            >
              <View
                style={[
                  styles.modalHeader,
                  { borderBottomColor: theme.colors.border }
                ]}
              >
                <Pressable
                  onPress={handleIOSCancel}
                  style={({ pressed }) => [
                    styles.modalButtonContainer,
                    { opacity: pressed ? 0.6 : 1 }
                  ]}
                >
                  <Text
                    style={[
                      styles.modalButton,
                      { color: theme.colors.textSecondary }
                    ]}
                  >
                    Cancel
                  </Text>
                </Pressable>
                <Text style={[styles.modalTitle, { color: theme.colors.text }]}>
                  Select Date
                </Text>
                <Pressable
                  onPress={handleIOSConfirm}
                  style={({ pressed }) => [
                    styles.modalButtonContainer,
                    { opacity: pressed ? 0.6 : 1 }
                  ]}
                >
                  <Text
                    style={[
                      styles.modalButton,
                      styles.modalButtonDone,
                      { color: theme.colors.primary }
                    ]}
                  >
                    Done
                  </Text>
                </Pressable>
              </View>
              <View style={styles.pickerContainer}>
                <DateTimePicker
                  value={selectedDate}
                  mode="date"
                  display="spinner"
                  onChange={(event, date) => {
                    if (date) {
                      setSelectedDate(date);
                    }
                  }}
                  textColor={theme.colors.text}
                />
              </View>
            </View>
          </Pressable>
        </Modal>
      ) : (
        showPicker && (
          <DateTimePicker
            value={selectedDate}
            mode="date"
            display="default"
            onChange={handleDateChange}
          />
        )
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: SPACING.LG
  },
  label: {
    fontSize: FONT_SIZE.MD,
    fontWeight: FONT_WEIGHT.MEDIUM,
    marginBottom: SPACING.SM
  },
  input: {
    borderWidth: BORDER_WIDTH.DEFAULT,
    borderRadius: BORDER_RADIUS.MD,
    paddingVertical: SPACING.MD,
    paddingHorizontal: SPACING.LG,
    justifyContent: "center",
    minHeight: 56
  },
  inputText: {
    fontSize: FONT_SIZE.LG,
    textAlign: "center",
    width: "100%"
  },
  error: {
    fontSize: FONT_SIZE.SM,
    marginTop: SPACING.XS
  },
  modalOverlay: {
    flex: 1,
    justifyContent: "flex-end",
    backgroundColor: "rgba(0, 0, 0, 0.4)"
  },
  modalContent: {
    borderTopLeftRadius: SPACING.XL,
    borderTopRightRadius: SPACING.XL,
    paddingBottom: Platform.OS === "ios" ? 34 : SPACING.LG,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: -2
    },
    shadowOpacity: 0.25,
    shadowRadius: 8,
    elevation: 5
  },
  modalHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: SPACING.LG,
    paddingVertical: SPACING.LG,
    borderBottomWidth: BORDER_WIDTH.DEFAULT
  },
  modalButtonContainer: {
    padding: SPACING.XS,
    minWidth: 70
  },
  modalButton: {
    fontSize: FONT_SIZE.LG,
    fontWeight: FONT_WEIGHT.MEDIUM
  },
  modalButtonDone: {
    fontWeight: FONT_WEIGHT.SEMIBOLD,
    textAlign: "right"
  },
  modalTitle: {
    fontSize: FONT_SIZE.LG,
    fontWeight: FONT_WEIGHT.SEMIBOLD
  },
  pickerContainer: {
    paddingVertical: SPACING.MD,
    alignItems: "center",
    justifyContent: "center"
  }
});
