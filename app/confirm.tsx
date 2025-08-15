import { ProductCollection } from '@/model/ProductCollection';
import { ProductsCollectionsService } from '@/services/products_collections_service';
import { MaterialIcons } from '@expo/vector-icons';
import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  KeyboardAvoidingView,
  Platform,
  SafeAreaView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

export default function ConfirmScreen() {
  const [loading, setLoading] = useState(false);
  const { product_name } = useLocalSearchParams();      
  const { product_id } = useLocalSearchParams();      
  const { quantity } = useLocalSearchParams();      
  
  const handleConfirm = async () => {
    try {
      setLoading(true);

      const tableProduct: ProductCollection = {
        product_id: parseInt(product_id as string),
        quantity: parseInt(quantity as string),
      };

      await ProductsCollectionsService.add(tableProduct);

      Alert.alert('Coleta enviada com sucesso!');
      router.replace('./codigo');
    } catch (err: any) {
      Alert.alert('Erro', err.message || 'Falha ao enviar a coleta.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <KeyboardAvoidingView
        style={styles.container}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <Text style={styles.title}>Confirmar Coleta</Text>

        <View style={styles.infoBox}>
          <InfoRow label="Produto" value={product_name as string} icon="inventory" />
          <InfoRow label="Quantidade" value={quantity as string} icon="plus-one" />
        </View>

        {loading ? (
          <ActivityIndicator size="large" color="#007bff" />
        ) : (
          <TouchableOpacity style={styles.confirmButton} onPress={handleConfirm}>
            <Text style={styles.confirmButtonText}>Confirmar Coleta</Text>
          </TouchableOpacity>
        )}
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

function InfoRow({
  label,
  value,
  icon,
}: {
  label: string;
  value: string | number;
  icon: any;
}) {
  return (
    <View style={styles.tableRow}>
      <MaterialIcons name={icon} size={24} color="#007bff" style={styles.tableIcon} />
      <View style={styles.tableCellLabel}>
        <Text style={styles.label}>{label}</Text>
      </View>
      <View style={styles.tableCellValue}>
        <Text
          style={styles.value}
          numberOfLines={1}
          ellipsizeMode="tail"
        >
          {String(value)}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 32,
    marginTop: 30,
    justifyContent: 'flex-start',
    backgroundColor: '#f8f8f8',
  },
  title: {
    fontSize: 30,
    fontWeight: 'bold',
    color: '#007bff',
    marginBottom: 32,
    textAlign: 'center',
  },
  infoBox: {
    marginBottom: 40,
    padding: 24,
    backgroundColor: '#fff',
    borderRadius: 12,
    elevation: 3,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
  },
  // Table styles
  tableRow: {
    flexDirection: 'row',
    alignItems: 'center',
    borderBottomColor: '#eee',
    borderBottomWidth: 1,
    paddingVertical: 8,
    minHeight: 38,
  },
  tableIcon: {
    width: 32,
    textAlign: 'center',
    marginRight: 4,
  },
  tableCellLabel: {
    flex: 2,
    paddingLeft: 6,
    justifyContent: 'flex-start',
  },
  tableCellValue: {
    flex: 3,
    alignItems: 'flex-end',
    paddingLeft: 8,
  },
  label: {
    fontSize: 18,
    color: '#333',
    fontWeight: '600',
    marginRight: 6,
  },
  value: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#000',
  },
  confirmButton: {
    backgroundColor: '#28a745',
    paddingVertical: 18,
    borderRadius: 10,
    alignItems: 'center',
  },
  confirmButtonText: {
    color: '#fff',
    fontSize: 20,
    fontWeight: 'bold',
  },
});

