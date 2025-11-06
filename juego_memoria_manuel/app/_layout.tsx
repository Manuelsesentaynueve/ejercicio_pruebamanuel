import React from "react";
import { Tabs } from "expo-router";
import { GamesProvider } from "../src/context/juegoscontext";
import { SafeAreaView } from "react-native-safe-area-context";
import { Text } from "react-native";

export default function Layout() {
  return (
    <GamesProvider>
      <SafeAreaView style={{ flex: 1 }}>
        <Tabs>
          <Tabs.Screen
            name="index"
            options={{ title: "Inicio", headerTitle: "juego de memoria para chiquis de tegucigalpa" }}
          />
          <Tabs.Screen
            name="jugar"
            options={{ title: "Jugar", headerTitle: "Partida" }}
          />
        </Tabs>
      </SafeAreaView>
    </GamesProvider>
  );
}
