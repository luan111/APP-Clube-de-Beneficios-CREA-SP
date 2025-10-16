import * as ImagePicker from 'expo-image-picker';
import React, { useRef, useState } from 'react';
import { ActivityIndicator, Alert, SafeAreaView, StatusBar, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { WebView } from 'react-native-webview';

// ============================================================
// CONFIGURAÇÕES
// ============================================================
const CONFIG = {
  url: 'https://www.scmweb.com.br/processos/index.php?pg=acesso&p308', 
  showLoadingIndicator: true,
  enableJavaScript: true,
  enableDomStorage: true,
  allowsBackForwardNavigationGestures: true, 
};

// ============================================================
// COMPONENTE PRINCIPAL
// ============================================================
export default function App() {
  const webViewRef = useRef<WebView>(null);
  const [loading, setLoading] = useState(true);

  // ==========================================================
  // ABRIR CÂMERA
  // ==========================================================
  const openCamera = async () => {
    // Pede permissão
    const permission = await ImagePicker.requestCameraPermissionsAsync();

    if (!permission.granted) {
      Alert.alert('Permissão negada', 'Você precisa permitir o acesso à câmera.');
      return;
    }

    // Abre a câmera
    const result = await ImagePicker.launchCameraAsync({
      allowsEditing: true,
      aspect: [4, 3],
      quality: 1,
    });

    if (!result.canceled) {
      Alert.alert('Foto capturada', 'A imagem foi registrada com sucesso!');
      console.log(result.assets[0].uri); // Caminho da imagem
      // aqui você pode enviar a foto para o site ou backend
    }
  };

  // Callbacks do WebView
  const handleLoadStart = () => setLoading(true);
  const handleLoadEnd = () => setLoading(false);
  const handleError = (syntheticEvent: any) => {
    const { nativeEvent } = syntheticEvent;
    console.error('WebView error: ', nativeEvent);
    setLoading(false);
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#ffffff" />
      
      <WebView
        ref={webViewRef}
        source={{ uri: CONFIG.url }}
        style={styles.webview}
        javaScriptEnabled={CONFIG.enableJavaScript}
        domStorageEnabled={CONFIG.enableDomStorage}
        startInLoadingState={CONFIG.showLoadingIndicator}
        onLoadStart={handleLoadStart}
        onLoadEnd={handleLoadEnd}
        onError={handleError}
        allowsBackForwardNavigationGestures={CONFIG.allowsBackForwardNavigationGestures}
        cacheEnabled={true}
        thirdPartyCookiesEnabled={true}
        sharedCookiesEnabled={true}
        mediaPlaybackRequiresUserAction={false}
        allowsInlineMediaPlayback={true}
        scalesPageToFit={true}
      />

      {/* Indicador de carregamento */}
      {loading && CONFIG.showLoadingIndicator && (
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#0066cc" />
        </View>
      )}

      {/* BOTÃO DE CÂMERA */}
      <TouchableOpacity style={styles.cameraButton} onPress={openCamera}>
        <Text style={styles.cameraButtonText}>📷 Abrir Câmera</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}

// ============================================================
// ESTILOS
// ============================================================
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
  },
  webview: {
    flex: 1,
  },
  loadingContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.8)',
  },
  cameraButton: {
    position: 'absolute',
    display: 'none',
    bottom: 30,
    right: 20,
    backgroundColor: '#0066cc',
    borderRadius: 50,
    paddingVertical: 12,
    paddingHorizontal: 20,
    elevation: 5,
  },
  cameraButtonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
});
