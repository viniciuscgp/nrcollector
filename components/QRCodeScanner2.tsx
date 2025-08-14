import { Camera, CameraView } from "expo-camera";
import React, { useEffect, useState } from "react";
import { Button, StyleSheet, Text, View } from "react-native";

interface QRCodeScannerProps {
  onScanned: (data: string) => void;
  onClose: () => void;
}

export default function QRCodeScanner2({ onScanned, onClose }: QRCodeScannerProps) {
  const [hasPermission, setHasPermission] = useState<boolean | null>(null);
  const [scanned, setScanned] = useState(false);

  useEffect(() => {
    (async () => {
      const { status } = await Camera.requestCameraPermissionsAsync();
      setHasPermission(status === "granted");
    })();
  }, []);

  const handleBarcodeScanned = ({ type, data }: { type: string; data: string }) => {
    setScanned(true);
    onScanned(data); // repassa o dado lido para o componente pai
    onClose(); // fecha o scanner
  };

  if (hasPermission === null) return <Text>Solicitando permissão à câmera...</Text>;
  if (hasPermission === false) return <Text>Sem acesso à câmera</Text>;

  return (
    <View style={styles.container}>
      <CameraView
        onBarcodeScanned={scanned ? undefined : handleBarcodeScanned}
        barcodeScannerSettings={{ barcodeTypes: ["qr", "pdf417"] }}
        style={StyleSheet.absoluteFillObject}
      />
      <View style={styles.footer}>
        {scanned && (
          <Button title="Escanear novamente" onPress={() => setScanned(false)} />
        )}
        <Button title="Fechar" onPress={onClose} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "flex-end",
  },
  footer: {
    backgroundColor: "rgba(0,0,0,0.5)",
    padding: 20,
  },
});
