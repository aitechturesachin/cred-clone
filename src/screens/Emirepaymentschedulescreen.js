import React from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from "react-native";
import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";

const getStatusIcon = (statusType) => {
  if (statusType === "paid") return { name: "checkmark-circle", color: "#00c853" };
  // Paid late = amber/orange (paid, but delayed)
  if (statusType === "late") return { name: "time", color: "#ff9500" };
  // Overdue = red (still unpaid)
  if (statusType === "overdue") return { name: "alert-circle", color: "#ff3b30" };
  if (statusType === "due") return { name: "calendar", color: "#ff7a4a" };
  if (statusType === "failed") return { name: "close-circle", color: "#9c27b0" };
  return { name: "ellipse-outline", color: "#999" };
};

const EMI_SCHEDULE = [
  {
    date: "02 oct '24",
    status: "paid on time",
    statusType: "paid",
    amount: "₹5,121",
  },
  {
    date: "02 nov '24",
    status: "paid on time",
    statusType: "paid",
    amount: "₹5,121",
  },
  {
    date: "02 dec '24",
    status: "paid on time",
    statusType: "paid",
    amount: "₹5,121",
  },

  {
    date: "02 jan '25",
    status: "paid on time",
    statusType: "paid",
    amount: "₹5,121",
  },
  {
    date: "02 feb '25",
    status: "paid on time",
    statusType: "paid",
    amount: "₹5,121",
  },
  {
    date: "02 mar '25",
    status: "paid on time",
    statusType: "paid",
    amount: "₹5,121",
  },
  {
    date: "02 apr '25",
    status: "paid on time",
    statusType: "paid",
    amount: "₹5,121",
  },
  {
    date: "02 may '25",
    status: "paid late",
    statusType: "late",
    amount: "₹5,121",
  },
  {
    date: "02 jun '25",
    status: "paid on time",
    statusType: "paid",
    amount: "₹5,121",
  },
  {
    date: "02 jul '25",
    status: "paid on time",
    statusType: "paid",
    amount: "₹5,121",
  },

  {
    date: "02 aug '25",
    status: "paid on time",
    statusType: "paid",
    amount: "₹5,121",
  },
  {
    date: "02 sep '25",
    status: "paid on time",
    statusType: "paid",
    amount: "₹5,121",
  },
  {
    date: "02 oct '25",
    status: "paid on time",
    statusType: "paid",
    amount: "₹5,121",
  },
  {
    date: "02 nov '25",
    status: "paid late",
    statusType: "late",
    amount: "₹5,121",
  },
  {
    date: "02 dec '25",
    status: "paid late",
    statusType: "late",
    amount: "₹5,121",
  },

  {
    date: "02 jan '26",
    status: "paid on time",
    statusType: "paid",
    amount: "₹5,121",
  },
  {
    date: "02 feb '26",
    status: "paid late",
    statusType: "late",
    amount: "₹5,121",
  },
  {
    date: "02 mar '26",
    statusType: "overdue",
    overdueCharges: "₹12,600.60",
    amount: "₹17,721.60",
  },
  {
    date: "02 apr '26",
    statusType: "overdue",
    overdueCharges: "₹11,040.87",
    amount: "₹16,161.87",
  },
  {
    date: "02 may '26",
    status: "paid late",
    statusType: "late",
    amount: "₹5,121",
    // statusType: "overdue",
    // overdueCharges: "₹1,320.87",
  },
  
  {
    date: "02 jun '26",
    status: "paid late",
    statusType: "late",
    amount: "₹5,121",
  },
  // {
  //   date: "02 jul '26",
  //   statusType: "overdue",
  //   overdueCharges: "₹1,600.25",
  //   amount: "₹6,721.60",
  // },

  {
    date: "02 jul '26",
    status: "paid late",
    statusType: "late",
    overdueCharges: "₹1,600.25",
    amount: "₹6,721.60",
  },
  {
    date: "02 aug '26",
    status: "paid late",
    statusType: "late",
    amount: "₹5,121",
  },

  {
    date: "02 sep '26",
    status: "paid on time",
    statusType: "paid",
    amount: "₹5,580.00",
  },
];

const EMIRepaymentScheduleScreen = ({ navigation }) => {
  const getStatusColor = (statusType) => {
    if (statusType === "paid") return "#00c853";
    if (statusType === "late") return "#ff9500"; // amber — paid late
    if (statusType === "overdue") return "#ff3b30"; // red — overdue
    if (statusType === "due") return "#ff7a4a";
    if (statusType === "failed") return "#9c27b0";
    return "#999";
  };

  const OVERDUE_CHARGES_COLOR = "#ff9800";

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation?.goBack()}
        >
          <Ionicons name="arrow-back" size={24} color="#fff" />
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} style={styles.scroll}>
        <View style={styles.titleRow}>
          <MaterialCommunityIcons name="calendar-clock" size={26} color="#fff" />
          <Text style={styles.title}>EMI repayment schedule</Text>
        </View>
        <View style={styles.subtitleRow}>
          <Ionicons name="trending-up" size={14} color="#00c853" />
          <Text style={styles.subtitle}>
            paying EMIs on time improves your credit score
          </Text>
        </View>

        <View style={styles.list}>
          {EMI_SCHEDULE.map((item, index) => {
            const statusIcon = getStatusIcon(item.statusType);
            return (
            <View
              key={item.date + index}
              style={[
                styles.emiRow,
                index < EMI_SCHEDULE.length - 1 && styles.emiRowBorder,
              ]}
            >
              <View style={styles.statusIconWrap}>
                <Ionicons
                  name={statusIcon.name}
                  size={20}
                  color={statusIcon.color}
                />
              </View>
              <View style={styles.emiLeft}>
                <Text style={styles.emiDate}>{item.date}</Text>
                {item.statusType === "overdue" ? (
                  <View style={styles.overdueStatusRow}>
                    <Text
                      style={[
                        styles.emiStatus,
                        { color: getStatusColor("overdue") },
                      ]}
                    >
                      Overdue
                    </Text>
                    <Text
                      style={[
                        styles.emiStatus,
                        { color: OVERDUE_CHARGES_COLOR },
                      ]}
                    >
                      {" "}
                      charges applied + {item.overdueCharges}
                    </Text>
                  </View>
                ) : (
                  <Text
                    style={[
                      styles.emiStatus,
                      { color: getStatusColor(item.statusType) },
                    ]}
                  >
                    {item.status}
                  </Text>
                )}
              </View>
              <Text style={styles.emiAmount}>{item.amount}</Text>
            </View>
            );
          })}
        </View>

        <View style={styles.footerNote}>
          <View style={styles.footerIcon}>
            <Ionicons name="information-circle" size={20} color="#666" />
          </View>
          <Text style={styles.footerText}>
            your last EMI is slightly different due to daily method of interest
            calculation & difference in days between withdrawal date & first EMI
            date.
          </Text>
        </View>

        <View style={{ height: 60 }} />
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#1a1a1a",
  },
  header: {
    paddingTop: 50,
    paddingHorizontal: 20,
    paddingBottom: 16,
  },
  backButton: {
    width: 40,
    height: 40,
    justifyContent: "center",
  },
  scroll: {
    flex: 1,
  },
  titleRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    paddingHorizontal: 20,
    marginBottom: 8,
  },
  title: {
    fontSize: 24,
    fontWeight: "700",
    color: "#fff",
    flex: 1,
  },
  subtitleRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    paddingHorizontal: 20,
    marginBottom: 24,
  },
  subtitle: {
    fontSize: 14,
    color: "#999",
    flex: 1,
  },
  list: {
    backgroundColor: "#252525",
    marginHorizontal: 20,
    borderRadius: 16,
    overflow: "hidden",
  },
  emiRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: 16,
    paddingHorizontal: 16,
  },
  emiRowBorder: {
    borderBottomWidth: 1,
    borderBottomColor: "#333",
  },
  statusIconWrap: {
    marginRight: 12,
  },
  emiLeft: {
    flex: 1,
  },
  overdueStatusRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    alignItems: "center",
  },
  emiDate: {
    fontSize: 16,
    fontWeight: "600",
    color: "#fff",
    marginBottom: 4,
  },
  emiStatus: {
    fontSize: 13,
    fontWeight: "500",
  },
  emiAmount: {
    fontSize: 16,
    fontWeight: "600",
    color: "#fff",
  },
  footerNote: {
    flexDirection: "row",
    alignItems: "flex-start",
    marginHorizontal: 20,
    marginTop: 24,
    padding: 14,
    backgroundColor: "#252525",
    borderRadius: 12,
  },
  footerIcon: {
    marginRight: 10,
    marginTop: 2,
  },
  footerText: {
    flex: 1,
    fontSize: 12,
    color: "#999",
    lineHeight: 18,
  },
});

export default EMIRepaymentScheduleScreen;
