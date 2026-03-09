import React, { useState } from "react";
import {
  Modal,
  Pressable,
  ScrollView,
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

interface DropdownOption {
  label: string;
  value: string | number;
}

interface DropdownProps {
  label?: string;
  placeholder?: string;
  value: string | number;
  onChange: (value: string | number) => void;
  options: DropdownOption[];
  error?: string;
  style?: any;
}

export const Dropdown: React.FC<DropdownProps> = ({
  label,
  placeholder,
  value,
  onChange,
  options,
  error,
  style
}) => {
  const { theme } = useTheme();
  const [showModal, setShowModal] = useState(false);

  const selectedOption = options.find((opt) => opt.value === value);
  const displayValue = selectedOption
    ? selectedOption.label
    : placeholder || "Select an option";

  const handleSelect = (selectedValue: string | number) => {
    onChange(selectedValue);
    setShowModal(false);
  };

  return (
    <View style={[styles.container, style]}>
      {label && !style && (
        <Text style={[styles.label, { color: theme.colors.text }]}>
          {label}
        </Text>
      )}
      <Pressable
        onPress={() => setShowModal(true)}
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
        <Text style={[styles.arrow, { color: theme.colors.text }]}>▼</Text>
      </Pressable>
      {error && (
        <Text style={[styles.error, { color: theme.colors.error }]}>
          {error}
        </Text>
      )}

      <Modal
        visible={showModal}
        transparent
        animationType="fade"
        onRequestClose={() => setShowModal(false)}
      >
        <Pressable
          style={styles.modalOverlay}
          onPress={() => setShowModal(false)}
        >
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
              <Text style={[styles.modalTitle, { color: theme.colors.text }]}>
                {label || "Select"}
              </Text>
              <Pressable
                onPress={() => setShowModal(false)}
                style={({ pressed }) => [
                  styles.closeButton,
                  { opacity: pressed ? 0.6 : 1 }
                ]}
              >
                <Text
                  style={[
                    styles.closeButtonText,
                    { color: theme.colors.textSecondary }
                  ]}
                >
                  ✕
                </Text>
              </Pressable>
            </View>
            <ScrollView style={styles.optionsList}>
              {options.map((option) => (
                <Pressable
                  key={option.value}
                  onPress={() => handleSelect(option.value)}
                  style={({ pressed }) => [
                    styles.option,
                    {
                      backgroundColor:
                        option.value === value
                          ? theme.colors.primary + "20"
                          : pressed
                            ? theme.colors.border
                            : "transparent"
                    }
                  ]}
                >
                  <Text
                    style={[
                      styles.optionText,
                      {
                        color:
                          option.value === value
                            ? theme.colors.primary
                            : theme.colors.text,
                        fontWeight:
                          option.value === value
                            ? FONT_WEIGHT.SEMIBOLD
                            : FONT_WEIGHT.REGULAR
                      }
                    ]}
                  >
                    {option.label}
                  </Text>
                  {option.value === value && (
                    <Text
                      style={[
                        styles.checkmark,
                        { color: theme.colors.primary }
                      ]}
                    >
                      ✓
                    </Text>
                  )}
                </Pressable>
              ))}
            </ScrollView>
          </View>
        </Pressable>
      </Modal>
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
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    minHeight: 56
  },
  inputText: {
    fontSize: FONT_SIZE.LG,
    flex: 1
  },
  arrow: {
    fontSize: FONT_SIZE.SM,
    marginLeft: SPACING.SM
  },
  error: {
    fontSize: FONT_SIZE.SM,
    marginTop: SPACING.XS
  },
  modalOverlay: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "rgba(0, 0, 0, 0.5)"
  },
  modalContent: {
    width: "80%",
    maxHeight: "70%",
    borderRadius: BORDER_RADIUS.LG,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2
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
  modalTitle: {
    fontSize: FONT_SIZE.XL,
    fontWeight: FONT_WEIGHT.SEMIBOLD
  },
  closeButton: {
    padding: SPACING.XS
  },
  closeButtonText: {
    fontSize: FONT_SIZE.XL,
    fontWeight: FONT_WEIGHT.MEDIUM
  },
  optionsList: {
    maxHeight: 400
  },
  option: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: SPACING.MD,
    paddingHorizontal: SPACING.LG,
    borderBottomWidth: BORDER_WIDTH.DEFAULT,
    borderBottomColor: "rgba(0, 0, 0, 0.05)"
  },
  optionText: {
    fontSize: FONT_SIZE.LG
  },
  checkmark: {
    fontSize: FONT_SIZE.XL,
    fontWeight: FONT_WEIGHT.BOLD
  }
});
