import { useAuth } from '@/context/AuthContext';
import api, { setApiToken } from '@/services/api';
import { useNavigation, useRouter } from 'expo-router';
import { useLayoutEffect, useState } from 'react';
import { Button, Image, KeyboardAvoidingView, Platform, StyleSheet, TextInput, useColorScheme, View } from 'react-native';
import { Colors } from 'react-native/Libraries/NewAppScreen';

export default function LoginScreen() {
    const router = useRouter();
    const { setToken } = useAuth();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const navigation = useNavigation();

    useLayoutEffect(() => {
        navigation.setOptions({ title: 'Identificação' });
    }, [navigation]);

    const colorScheme = useColorScheme();
    const placeholderColor = colorScheme === 'dark'
        ? Colors.dark.icon
        : Colors.light.placeholder;

    const login = async () => {
        try {
            const res = await api.post('/auth/login', { email, password });
            const { token } = res.data;

            setApiToken(token);
            setToken(token);
            router.replace('/codigo');
        } catch (err) {
            console.error('Erro no login:', err);
        }
    };

    return (
        <KeyboardAvoidingView
            style={styles.KeyboardAvoiding}
            behavior={Platform.OS === "ios" ? "padding" : "position"}
            keyboardVerticalOffset={0} 
        >
            <View style={styles.container}>
                <Image
                    source={require('../assets/images/logotipo_nrmesas.png')}
                    style={styles.logo}
                />

                <TextInput
                    placeholder="Email"
                    style={styles.input}
                    autoCapitalize="none"
                    value={email}
                    onChangeText={setEmail}
                    placeholderTextColor={placeholderColor}
                />
                <TextInput
                    placeholder="Senha"
                    style={styles.input}
                    secureTextEntry
                    value={password}
                    onChangeText={setPassword}
                    placeholderTextColor={placeholderColor}
                />
                <View style={{ width: '80%', maxWidth: 400 }}>
                    <Button title="Entrar" onPress={login} />
                </View>
            </View>
        </KeyboardAvoidingView>
    );
}

const styles = StyleSheet.create({
    KeyboardAvoiding: {
        flex:1,
        justifyContent:"center",
        backgroundColor:"#fff"
    },
    container: {
        justifyContent: 'center',
        alignItems: 'center',
        padding: 20,
        backgroundColor: "#fff",
        width: '100%',
        maxWidth: 500,
    },
    title: { fontSize: 24, textAlign: 'center', marginBottom: 0, color: Colors.dark.text },
    input: {
        borderWidth: 1,
        borderColor: '#ccc',
        padding: 12,
        marginBottom: 10,
        borderRadius: 6,
        width: '80%',
    },
    logo: {
        width: 200,
        height: 200,
        marginBottom: 20,
    },
});
