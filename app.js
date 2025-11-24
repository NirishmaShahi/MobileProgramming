import React, { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  Modal,
  TextInput,
  StyleSheet,
  ScrollView,
  Alert,
  SafeAreaView
} from "react-native";

export default function App() {
  const [menuVisible, setMenuVisible] = useState(false);
  const [categoryModal, setCategoryModal] = useState(null);

  const [expenseName, setExpenseName] = useState("");
  const [expenseAmount, setExpenseAmount] = useState("");
  const [expenseDate, setExpenseDate] = useState("");

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#ffd9e8" }}>
      <View style={styles.container}>
        {/* NAV BAR */}
        <View style={styles.navbar}>
          <Text style={styles.logo}>ReceiptSaver</Text>

          <TouchableOpacity onPress={() => setMenuVisible(true)}>
            <Text style={styles.hamburger}>☰</Text>
          </TouchableOpacity>
        </View>

        {/* MENU MODAL */}
        <Modal visible={menuVisible} transparent animationType="fade">
          <View style={styles.menuModal}>
            <View style={styles.menuBox}>
              <TouchableOpacity onPress={() => setMenuVisible(false)}>
                <Text style={styles.closeBtn}>✕</Text>
              </TouchableOpacity>

              <Text style={styles.menuItem}>Home</Text>
              <Text style={styles.menuItem}>Add Receipt</Text>
              <Text style={styles.menuItem}>Search</Text>
              <Text style={styles.menuItem}>Settings</Text>
            </View>
          </View>
        </Modal>

        {/* MAIN CONTENT */}
        <ScrollView contentContainerStyle={{ padding: 20 }}>
          <Text style={styles.heading}>Your Receipts</Text>

          {/* CATEGORY CARDS */}
          <View style={styles.row}>
            <TouchableOpacity
              style={styles.card}
              onPress={() => setCategoryModal("Grocery")}
            >
              <Text style={styles.cardText}>Grocery</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.card}
              onPress={() => setCategoryModal("Skincare")}
            >
              <Text style={styles.cardText}>Skincare</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.row}>
            <TouchableOpacity
              style={styles.card}
              onPress={() => setCategoryModal("Others")}
            >
              <Text style={styles.cardText}>Others</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.addCard}
              onPress={() => Alert.alert("Feature coming soon!")}
            >
              <Text style={styles.addText}>+ Add Category</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>

        {/* CATEGORY DETAILS MODAL */}
        <Modal visible={categoryModal !== null} transparent animationType="slide">
          <View style={styles.detailsModal}>
            <View style={styles.detailsBox}>
              <Text style={styles.detailsHeading}>{categoryModal} Expense</Text>

              <TextInput
                placeholder="Expense Name"
                style={styles.input}
                value={expenseName}
                onChangeText={setExpenseName}
              />

              <TextInput
                placeholder="Amount (Rs)"
                style={styles.input}
                keyboardType="numeric"
                value={expenseAmount}
                onChangeText={setExpenseAmount}
              />

              <TextInput
                placeholder="Date (DD/MM/YYYY)"
                style={styles.input}
                value={expenseDate}
                onChangeText={setExpenseDate}
              />

              <TouchableOpacity
                style={styles.cameraBtn}
                onPress={() => Alert.alert("Camera Coming Soon!")}
              >
                <Text style={styles.cameraText}>📷 Take Photo</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.saveBtn}
                onPress={() => {
                  Alert.alert("Saved!", "Your expense has been added.");
                  setCategoryModal(null);
                }}
              >
                <Text style={styles.saveText}>Save Receipt</Text>
              </TouchableOpacity>

              <TouchableOpacity onPress={() => setCategoryModal(null)}>
                <Text style={styles.cancelText}>Cancel</Text>
              </TouchableOpacity>
            </View>
          </View>
        </Modal>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff5fa" },

  navbar: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 15,
    paddingVertical: 12,
    backgroundColor: "#ffd9e8",
    width: "100%",
  },

  logo: { fontSize: 20, fontWeight: "bold", color: "#333" },
  hamburger: { fontSize: 26, padding: 5 },

  heading: { fontSize: 22, fontWeight: "bold", marginBottom: 15 },

  row: { flexDirection: "row", justifyContent: "space-between", marginBottom: 15 },

  card: {
    backgroundColor: "#ffe4ef",
    padding: 20,
    width: "48%",
    borderRadius: 12,
    alignItems: "center",
  },

  addCard: {
    backgroundColor: "#ffcfe0",
    padding: 20,
    width: "48%",
    borderRadius: 12,
    alignItems: "center",
  },

  cardText: { fontSize: 18, fontWeight: "600" },
  addText: { fontSize: 16, fontWeight: "600" },

  // MENU
  menuModal: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.4)",
    justifyContent: "flex-start",
  },
  menuBox: {
    backgroundColor: "#fff",
    width: "70%",
    padding: 20,
    height: "100%",
  },
  closeBtn: { fontSize: 22, alignSelf: "flex-end" },
  menuItem: { marginVertical: 15, fontSize: 18 },

  // CATEGORY DETAILS MODAL
  detailsModal: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.4)",
    justifyContent: "center",
    padding: 20,
  },
  detailsBox: {
    backgroundColor: "#fff",
    padding: 20,
    borderRadius: 12,
  },

  detailsHeading: { fontSize: 20, fontWeight: "bold", marginBottom: 15 },

  input: {
    borderWidth: 1,
    borderColor: "#ddd",
    padding: 10,
    borderRadius: 10,
    marginBottom: 15,
  },
  cameraBtn: {
    backgroundColor: "#ffe4ef",
    padding: 12,
    borderRadius: 10,
    alignItems: "center",
  },
  cameraText: { fontSize: 15 },

  saveBtn: {
    backgroundColor: "#ff8fb1",
    padding: 14,
    borderRadius: 10,
    marginTop: 15,
  },
  saveText: { color: "#fff", textAlign: "center", fontSize: 16 },

  cancelText: {
    marginTop: 15,
    textAlign: "center",
    fontSize: 16,
    color: "red",
  },
});
