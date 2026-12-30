import { MaterialCommunityIcons as Icon } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import type { ReactNode } from "react";
import { Pressable, ScrollView, Switch, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Banner, ui as base, s } from "../../home/components/ui";
import { IconName, Item, Plain } from "../../profile/components/parts";

export { Banner };
export type { IconName };

// Same text and card styles as the other profile pages
export const ui = {
  card: [base.card, base.row],
  title: base.title,
  subtitle: base.small,
  body: base.small,
  section: [base.title, base.gap, { marginBottom: s(8) }],
  flex: { flex: 1 },
};

export function Screen({
  title,
  children,
  footer,
}: {
  title: string;
  children: ReactNode;
  footer?: ReactNode;
}) {
  const router = useRouter();
  if (!footer) return <Plain title={title}>{children}</Plain>;

  // No logo header here. The tabs stay inside the safe area, above the phone's navigation bar
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#FAF8EA" }}>
      <View style={[base.row, { gap: s(12), padding: s(14) }]}>
        <Pressable
          onPress={() => router.back()}
          hitSlop={12}
          accessibilityLabel="Go back"
        >
          <Icon name="arrow-left" size={s(20)} color="#1F1F1F" />
        </Pressable>
        <Text style={[base.title, { fontSize: s(16) }]}>{title}</Text>
      </View>
      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={{
          paddingHorizontal: s(14),
          paddingBottom: s(20),
        }}
      >
        {children}
      </ScrollView>
      {footer}
    </SafeAreaView>
  );
}

type RowProps = {
  title: string;
  subtitle?: string;
  icon?: IconName;
  right?: ReactNode;
  onPress?: () => void;
};

export function Row({ title, subtitle, icon, right, onPress }: RowProps) {
  if (icon && !right) {
    return (
      <Item
        icon={icon}
        title={title}
        sub={subtitle}
        onPress={onPress}
        arrow={!!onPress}
      />
    );
  }
  return (
    <View style={ui.card}>
      {icon && (
        <Icon name={icon} size={s(26)} color="#1F1F1F" style={base.lead} />
      )}
      <View style={ui.flex}>
        <Text style={base.title}>{title}</Text>
        {!!subtitle && <Text style={base.small}>{subtitle}</Text>}
      </View>
      {right}
    </View>
  );
}

export function Toggle({
  value,
  onChange,
}: {
  value: boolean;
  onChange: (v: boolean) => void;
}) {
  return (
    <Switch
      value={value}
      onValueChange={onChange}
      thumbColor="#FFFFFF"
      trackColor={{ false: "#D8D8D8", true: "#FFD16A" }}
      ios_backgroundColor="#D8D8D8"
    />
  );
}

export function Article({
  intro,
  sections,
}: {
  intro: string;
  sections: [string, string][];
}) {
  return (
    <>
      <Text style={base.small}>{intro}</Text>
      {sections.map(([heading, text]) => (
        <View key={heading} style={base.gap}>
          <Text style={base.title}>{heading}</Text>
          <Text style={base.small}>{text}</Text>
        </View>
      ))}
    </>
  );
}
