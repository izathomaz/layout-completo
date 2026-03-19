import { AntDesign, Ionicons } from "@expo/vector-icons";
import { Tabs } from "expo-router";
import React from "react";

export default function TabsLayout() {
  return (
    <Tabs screenOptions={{ 
      tabBarStyle:{
        backgroundColor: '#bfffdc',
        height:100,
      },
      tabBarLabelStyle: {
        fontSize: 14,
        fontWeight:'bold',
      },
        headerShown: true,
        tabBarActiveTintColor: '#ff93c4', // Cor da aba selecionada (Azul)
        tabBarInactiveTintColor: '#e13e87', // Cor da aba inativa (Cinza)
        }}>
      <Tabs.Screen
        name="index"
        options={{ 
            title: "Seja bem-vindo ao meu app!",
            tabBarIcon: ({ color }) => <AntDesign name="car" size={24} color="#e13683" />,
            tabBarBadge:10,
         }}
      />
      <Tabs.Screen
        name="perfil"
        options={{ 
            title: "Perfil", 
            tabBarIcon: ({ color }) => <Ionicons name="person" size={24} color={color} />
        }}
      />
        <Tabs.Screen
        name="calendario"
        options={{ 
            title: "Calendário", 
            tabBarIcon: ({ color }) => <AntDesign name="calendar" size={24} color="black" />
        }}
      />
    </Tabs>
  );
}