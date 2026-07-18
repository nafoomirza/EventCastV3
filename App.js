import React, { useEffect, useState } from "react";
import { ActivityIndicator, SafeAreaView, StyleSheet, Text, View } from "react-native";
import { Asset } from "expo-asset";
import { WebView } from "react-native-webview";

export default function App() {
  const [webUri, setWebUri] = useState(null);
  const [loadError, setLoadError] = useState(null);

  useEffect(() => {
    let isMounted = true;

    async function loadWebsite() {
      try {
        const asset = Asset.fromModule(require("./websources/index.html"));
        await asset.downloadAsync();

        if (isMounted) {
          setWebUri(asset.localUri ?? asset.uri);
        }
      } catch (error) {
        if (isMounted) {
          setLoadError("Unable to load the local website file.");
        }
      }
    }

    loadWebsite();

    return () => {
      isMounted = false;
    };
  }, []);

  if (loadError) {
    return (
      <SafeAreaView style={styles.errorShell}>
        <View style={styles.errorCard}>
          <Text style={styles.errorTitle}>Web wrapper error</Text>
          <Text style={styles.errorText}>{loadError}</Text>
          <Text style={styles.errorHint}>
            Make sure websources/index.html exists and the app is rebuilt.
          </Text>
        </View>
      </SafeAreaView>
    );
  }

  if (!webUri) {
    return (
      <SafeAreaView style={styles.loadingShell}>
        <ActivityIndicator size="large" color="#0f62fe" />
        <Text style={styles.loadingText}>Loading website...</Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <WebView
        source={{ uri: webUri }}
        style={styles.webview}
        originWhitelist={["*"]}
        javaScriptEnabled
        domStorageEnabled
        allowFileAccess
        allowUniversalAccessFromFileURLs
        setSupportMultipleWindows={false}
        onError={() => setLoadError("The website could not be opened in the wrapper.")}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#ffffff",
  },
  webview: {
    flex: 1,
  },
  loadingShell: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#ffffff",
    gap: 12,
  },
  loadingText: {
    fontSize: 16,
    color: "#111827",
  },
  errorShell: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#f3f4f6",
    padding: 24,
  },
  errorCard: {
    width: "100%",
    maxWidth: 420,
    backgroundColor: "#ffffff",
    borderRadius: 16,
    padding: 20,
    shadowColor: "#000",
    shadowOpacity: 0.12,
    shadowRadius: 18,
    shadowOffset: { width: 0, height: 10 },
    elevation: 4,
  },
  errorTitle: {
    fontSize: 20,
    fontWeight: "700",
    color: "#111827",
    marginBottom: 8,
  },
  errorText: {
    fontSize: 16,
    color: "#374151",
    marginBottom: 8,
  },
  errorHint: {
    fontSize: 14,
    color: "#6b7280",
  },
});
