import { router, useRootNavigationState } from "expo-router";
import { useEffect } from "react";
import { InteractionManager } from "react-native";

export default function Index() {
  const rootNavigationState = useRootNavigationState();

  useEffect(() => {
    if (!rootNavigationState?.key) return;

    // Espera a navegação inicial estabilizar
    const task = InteractionManager.runAfterInteractions(() => {
      router.replace("/login");
    });

    return () => task.cancel();
  }, [rootNavigationState]);

  return null;
}
