import { router, useFocusEffect, useLocalSearchParams, useNavigation } from 'expo-router';
import { useCallback, useLayoutEffect, useRef, useState } from 'react';
import {
    Button,
    KeyboardAvoidingView,
    Platform,
    StyleSheet,
    Text,
    TextInput,
    View,
} from 'react-native';

export default function QuantityScreen() {
    const [qtde, setQtde] = useState('1');
    const navigation = useNavigation();
    const inputRef = useRef<TextInput>(null);
    const [needToClear, setNeedToClear] = useState(true);

    const quantity = parseInt(qtde);
    const { product_id } = useLocalSearchParams();
    const { product_name } = useLocalSearchParams();

    useLayoutEffect(() => {
        navigation.setOptions({ title: 'Digite a quantidade' });
    }, [navigation]);

    useFocusEffect(
        useCallback(() => {
            if (needToClear) {
                setQtde('1');
                setNeedToClear(false);
                setTimeout(() => {
                    inputRef.current?.focus();
                }, 300); 
            }
        }, [needToClear])
    );

    const handleConfirm = () => {
        if (!isNaN(quantity) && quantity > 0) {
            setNeedToClear(true);
            router.push(`./confirm?product_id=${product_id}&quantity=${quantity}&product_name=${encodeURIComponent(product_name as string)}`);
        } else {
            alert("Informe a quantidade")
        }
    };

    return (
        <KeyboardAvoidingView
            style={styles.container}
            behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        >
            <Text style={styles.title}>{product_name}</Text>
            <Text style={styles.title}>Quantidade</Text>

            <TextInput
                ref={inputRef}
                style={styles.input}
                keyboardType="numeric"
                value={qtde}
                onChangeText={setQtde}
                autoFocus
                textAlign="center"
                placeholder=""
                onSubmitEditing={handleConfirm}
            />

            <View style={styles.buttonArea}>
                <Button title="Confirmar" onPress={handleConfirm} />
            </View>
        </KeyboardAvoidingView>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, justifyContent: 'flex-start', alignItems: 'center', padding: 24 },
    title: { fontSize: 28, marginBottom: 24, fontWeight: "800" },
    input: {
        fontSize: 48,
        backgroundColor: 'white',
        borderRadius: 12,
        padding: 20,
        width: '80%',
        borderColor: '#ccc',
        borderWidth: 1,
    },
    buttonArea: { marginTop: 32, width: '60%' },
});
