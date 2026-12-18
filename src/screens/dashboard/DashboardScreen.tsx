import { ScrollView, StatusBar, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const overview = [
  { icon: "☑", value: "560", label: "Total Orders" },
  { icon: "▤", value: "₹8,50,000", label: "Total Revenue" },
  { icon: "⚒", value: "86", label: "Total Restaurants" },
  { icon: "♧", value: "46", label: "Total Partners" },
];

const orders = [
  { icon: "＋", value: "12", label: "New", color: "#EFF5FF" },
  { icon: "♕", value: "18", label: "Preparing", color: "#FFF3E9" },
  { icon: "▱", value: "16", label: "Ready", color: "#F6EEFF" },
  { icon: "♧", value: "25", label: "On the Way", color: "#EAF5FF" },
  { icon: "✓", value: "75", label: "Delivered", color: "#ECF9ED" },
  { icon: "⊗", value: "8", label: "Cancelled", color: "#FFF0F0" },
];

function SectionTitle({ title }: { title: string }) {
  return <Text style={styles.sectionTitle}>{title}</Text>;
}

function SummaryCard({
  icon,
  value,
  label,
}: {
  icon: string;
  value: string;
  label: string;
}) {
  return (
    <View style={styles.summaryCard}>
      <Text style={styles.cardIcon}>{icon}</Text>
      <View style={styles.cardText}>
        <Text style={styles.cardValue}>{value}</Text>
        <Text style={styles.cardLabel}>{label}</Text>
      </View>
    </View>
  );
}

export default function DashboardScreen() {
  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFDF5" />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={styles.logo}>🍱 Bhukku</Text>
            <Text style={styles.adminLabel}>ADMIN</Text>
          </View>
          <Text style={styles.notification}>♧</Text>
        </View>

        {/* Dashboard heading */}
        <Text style={styles.heading}>Dashboard</Text>
        <Text style={styles.subtitle}>Overview of your business</Text>

        {/* Overview */}
        <SectionTitle title="📊  Overview" />

        <View style={styles.grid}>
          {overview.map((item) => (
            <SummaryCard key={item.label} {...item} />
          ))}
        </View>

        {/* Today's Orders */}
        <View style={styles.sectionHeader}>
          <SectionTitle title="📦  Today's Orders" />
          <Text style={styles.viewAll}>View All ›</Text>
        </View>

        <View style={styles.orderGrid}>
          {orders.map((item) => (
            <View
              key={item.label}
              style={[styles.orderCard, { backgroundColor: item.color }]}
            >
              <Text style={styles.orderIcon}>{item.icon}</Text>
              <Text style={styles.orderValue}>{item.value}</Text>
              <Text style={styles.orderLabel}>{item.label}</Text>
            </View>
          ))}
        </View>

        {/* Revenue */}
        <View style={styles.sectionCard}>
          <SectionTitle title="📈  Revenue Overview" />
          <Text style={styles.revenueAmount}>₹ 3,50,000</Text>
          <Text style={styles.growth}>↑ 12% vs last month</Text>
          <Text style={styles.chart}>▁ ▂ ▃ ▂ ▄ ▃ ▅ ▄ ▇</Text>
        </View>

        {/* Restaurants */}
        <View style={styles.sectionCard}>
          <SectionTitle title="🍴  Restaurants" />
          <View style={styles.statRow}>
            <Text style={styles.statLabel}>Active</Text>
            <Text style={styles.statValue}>75</Text>
          </View>
          <View style={styles.statRow}>
            <Text style={styles.statLabel}>Pending Approval</Text>
            <Text style={styles.statValue}>7</Text>
          </View>
          <View style={styles.statRow}>
            <Text style={styles.statLabel}>Temporarily Closed</Text>
            <Text style={styles.statValue}>4</Text>
          </View>
        </View>

        {/* Delivery Partners */}
        <View style={styles.sectionCard}>
          <SectionTitle title="🚲  Delivery Partners" />
          <View style={styles.statRow}>
            <Text style={styles.statLabel}>Active</Text>
            <Text style={styles.statValue}>26</Text>
          </View>
          <View style={styles.statRow}>
            <Text style={styles.statLabel}>Pending Approval</Text>
            <Text style={styles.statValue}>12</Text>
          </View>
          <View style={styles.statRow}>
            <Text style={styles.statLabel}>Inactive</Text>
            <Text style={styles.statValue}>8</Text>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#FFFDF5",
  },
  scrollContent: {
    paddingHorizontal: 16,
    paddingBottom: 24,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 8,
    marginBottom: 22,
  },
  logo: {
    fontSize: 22,
    fontWeight: "900",
    color: "#603A20",
  },
  adminLabel: {
    fontSize: 10,
    color: "#795B35",
    letterSpacing: 2,
    marginTop: 2,
  },
  notification: {
    fontSize: 25,
    color: "#603A20",
  },
  heading: {
    fontSize: 27,
    fontWeight: "800",
    color: "#49271D",
  },
  subtitle: {
    fontSize: 13,
    color: "#77716B",
    marginTop: 3,
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 15,
    fontWeight: "700",
    color: "#56352A",
    marginBottom: 12,
  },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    gap: 10,
    marginBottom: 22,
  },
  summaryCard: {
    width: "48%",
    minHeight: 70,
    backgroundColor: "#FFFCF2",
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#EEE6D7",
    padding: 12,
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    elevation: 2,
  },
  cardIcon: {
    fontSize: 22,
    color: "#76502D",
  },
  cardText: {
    flex: 1,
  },
  cardValue: {
    fontSize: 15,
    fontWeight: "800",
    color: "#493027",
  },
  cardLabel: {
    fontSize: 10,
    color: "#77716B",
    marginTop: 3,
  },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  viewAll: {
    color: "#D99C25",
    fontSize: 11,
    marginBottom: 12,
  },
  orderGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    gap: 8,
    marginBottom: 16,
  },
  orderCard: {
    width: "31.5%",
    minHeight: 76,
    borderRadius: 10,
    justifyContent: "center",
    alignItems: "center",
    padding: 7,
    elevation: 1,
  },
  orderIcon: {
    fontSize: 17,
    color: "#76502D",
  },
  orderValue: {
    fontSize: 16,
    fontWeight: "800",
    color: "#493027",
    marginTop: 2,
  },
  orderLabel: {
    fontSize: 10,
    color: "#594D45",
    marginTop: 2,
  },
  sectionCard: {
    backgroundColor: "#FFFEFA",
    borderWidth: 1,
    borderColor: "#EEE8DD",
    borderRadius: 15,
    padding: 14,
    marginBottom: 14,
    elevation: 1,
  },
  revenueAmount: {
    fontSize: 22,
    fontWeight: "900",
    color: "#39271F",
  },
  growth: {
    color: "#32934A",
    fontSize: 11,
    fontWeight: "600",
    marginTop: 5,
  },
  chart: {
    color: "#E6B74C",
    fontSize: 25,
    letterSpacing: 7,
    marginTop: 8,
    textAlign: "center",
  },
  statRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 7,
    borderBottomWidth: 0.5,
    borderBottomColor: "#EEE8DD",
  },
  statLabel: {
    fontSize: 12,
    color: "#655B53",
  },
  statValue: {
    fontSize: 12,
    fontWeight: "700",
    color: "#493027",
  },
});
