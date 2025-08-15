import QRCodeScanner2 from '@/components/QRCodeScanner2';
import { Product } from '@/model/Product';
import { ProductsService } from '@/services/products_service';
import { MaterialIcons } from '@expo/vector-icons';
import { router, useNavigation } from 'expo-router';
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import {
  KeyboardAvoidingView,
  Modal,
  Platform,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View
} from 'react-native';

export default function CodigoScreen() {
  const codeRef = useRef<TextInput>(null);
  const navigation = useNavigation();
  const [code, setCode] = useState('');
  const [modalVisible, setModalVisible] = useState(false);

  useLayoutEffect(() => {
    navigation.setOptions({ title: 'Selecione o produto' });
  }, [navigation]);

  useEffect(() => {
  }, []);

  const confirmarCodigo = async () => {
    let product: Product | null = null;
    try {
      product = await ProductsService.getProductById(code);
      router.push(`./quantity?product_id=${String(product.id)}&product_name=${encodeURIComponent(product.name)}`);
    } catch (error) {
      alert('Produto não encontrado');
      setCode('');
      codeRef.current?.focus();
    }
  }

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <Text style={styles.title}>Código de Barras</Text>

      <TextInput
        ref={codeRef}
        style={styles.input}
        keyboardType="numeric"
        autoFocus
        maxLength={4}
        value={code}
        onChangeText={setCode}
        placeholder="Ex: 12"
        textAlign="center"
        onSubmitEditing={confirmarCodigo}
      />

      <View style={styles.buttonArea}>
        <TouchableOpacity
          style={code ? [styles.button, { backgroundColor: '#28a745' }] :
            [styles.button, { backgroundColor: '#AABBAA' }]}
          onPress={confirmarCodigo}
          disabled={!code}
        >
          <Text style={styles.buttonText}>Confirmar</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.button, { backgroundColor: '#007bff' }]}
          onPress={() => setModalVisible(true)}
        >
          <MaterialIcons name="qr-code-scanner" size={24} color="#fff" />
          <Text style={styles.buttonText}> Ler do Scanner</Text>
        </TouchableOpacity>
      </View>

      <Modal visible={modalVisible} animationType="slide">
        <QRCodeScanner2
          onScanned={(data) => {
            setCode(data);
            setModalVisible(false);
          }}
          onClose={() => setModalVisible(false)}
        />
      </Modal>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f2f2f2',
    justifyContent: 'flex-start',
    alignItems: 'center',
    padding: 24,
    paddingTop: 32,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 24,
    textAlign: 'center',
  },
  input: {
    fontSize: 48,
    backgroundColor: 'white',
    borderRadius: 12,
    paddingVertical: 20,
    paddingHorizontal: 40,
    width: '80%',
    borderColor: '#ccc',
    borderWidth: 1,
  },
  buttonArea: {
    marginTop: 16,
    width: '80%',
    alignItems: 'center',
    gap: 16,
  },
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    paddingHorizontal: 24,
    borderRadius: 10,
    width: '100%',
  },
  buttonText: {
    color: '#fff',
    fontSize: 18,
    marginLeft: 8,
    fontWeight: 'bold',
  },
});
